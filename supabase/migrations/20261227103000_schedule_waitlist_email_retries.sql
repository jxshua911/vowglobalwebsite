-- Only newly submitted waitlist registrations should enter the email queue.
-- Historical waitlist members remain on the list but are not retroactively emailed.

begin;

alter table public.vow_waitlist
  alter column email_status set default 'skipped';

alter table public.vow_waitlist
  drop constraint if exists vow_waitlist_email_status_check;

alter table public.vow_waitlist
  add constraint vow_waitlist_email_status_check
  check (email_status in ('pending', 'sending', 'accepted', 'failed', 'skipped'));

update public.vow_waitlist
set email_status = 'skipped'
where email_status = 'pending'
  and email_attempts = 0
  and email_last_attempt_at is null
  and created_at <= '2026-12-26T16:34:46.804Z'::timestamptz;

comment on column public.vow_waitlist.email_status is
  'Resend state: pending, sending, accepted, failed, or skipped. Legacy waitlist entries are skipped and are never emailed retroactively. Accepted means provider acceptance, not confirmed inbox delivery.';

commit;

-- Retry only records explicitly queued by the current signup endpoint.
-- The internal endpoint uses the existing server-to-server secret and processes at most 25 per run.
select cron.schedule(
  'vow-waitlist-email-retry',
  '*/5 * * * *',
  $job$
    select net.http_post(
      url := 'https://vqsrdausvmfjayffxiuh.supabase.co/functions/v1/vow-website-chat',
      body := '{"action":"waitlist_retry"}'::jsonb,
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'apikey', 'sb_publishable_M6qmsILtc2ORJ_3tSe5OQg_Fv6RaTib',
        'x-vow-internal-secret', (
          select decrypted_secret
          from vault.decrypted_secrets
          where name = 'vow_push_internal_secret'
          limit 1
        )
      ),
      timeout_milliseconds := 10000
    );
  $job$
)
where not exists (
  select 1 from cron.job where jobname = 'vow-waitlist-email-retry'
);
