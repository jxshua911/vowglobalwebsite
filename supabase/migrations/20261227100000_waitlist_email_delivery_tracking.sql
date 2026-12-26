-- Track transactional VOW waitlist confirmation emails independently from sign-up records.
begin;

alter table public.vow_waitlist
  add column if not exists email_status text not null default 'pending',
  add column if not exists email_attempts integer not null default 0,
  add column if not exists email_last_attempt_at timestamptz,
  add column if not exists email_accepted_at timestamptz,
  add column if not exists email_provider_message_id text,
  add column if not exists email_error text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'vow_waitlist_email_status_check'
      and conrelid = 'public.vow_waitlist'::regclass
  ) then
    alter table public.vow_waitlist
      add constraint vow_waitlist_email_status_check
      check (email_status in ('pending', 'sending', 'accepted', 'failed'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'vow_waitlist_email_attempts_check'
      and conrelid = 'public.vow_waitlist'::regclass
  ) then
    alter table public.vow_waitlist
      add constraint vow_waitlist_email_attempts_check
      check (email_attempts >= 0 and email_attempts <= 3);
  end if;
end $$;

create index if not exists vow_waitlist_email_delivery_retry_idx
  on public.vow_waitlist (email_status, email_last_attempt_at)
  where email_status in ('pending', 'failed');

comment on column public.vow_waitlist.email_status is
  'Resend transactional state: pending, sending, accepted, or failed. Accepted means provider acceptance, not confirmed inbox delivery.';
comment on column public.vow_waitlist.email_attempts is
  'Number of waitlist confirmation send attempts; capped at three.';
comment on column public.vow_waitlist.email_provider_message_id is
  'Message ID returned by Resend after provider acceptance.';

commit;
