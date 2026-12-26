import { useState, type FormEvent } from "react";

const SUPABASE_URL = "https://vqsrdausvmfjayffxiuh.supabase.co";
const SUPABASE_KEY = "sb_publishable_M6qmsILtc2ORJ_3tSe5OQg_Fv6RaTib";
const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/vow-website-chat`;

type Status = "idle" | "loading" | "success" | "duplicate" | "error";
type EmailStatus = "pending" | "sending" | "accepted" | "failed" | null;

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [emailStatus, setEmailStatus] = useState<EmailStatus>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    if (String(formData.get("website") || "").trim()) return;

    setStatus("loading");
    setEmailStatus(null);

    try {
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "waitlist",
          email: email.trim().toLowerCase(),
          source: "website-home",
          website: String(formData.get("website") || ""),
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      const result = await response.json().catch(() => ({}));
      setEmail("");
      setEmailStatus(
        result.email_status === "accepted" || result.email_status === "failed" ||
        result.email_status === "sending" || result.email_status === "pending"
          ? result.email_status
          : "failed",
      );
      setStatus(result.duplicate ? "duplicate" : "success");
    } catch {
      setStatus("error");
    }
  }

  const emailMessage = emailStatus === "accepted"
    ? "Your confirmation email is on its way from VOW Team."
    : emailStatus === "sending" || emailStatus === "pending"
      ? "Your registration is saved. Your confirmation email is being processed."
      : "Your registration is saved, but we couldn't send the confirmation email yet. Please try again in a few minutes.";

  return (
    <div>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="waitlist-email">Email address</label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={status === "loading"}
            placeholder="you@example.com"
            className="vow-field !mt-0 min-h-12 flex-1 border border-vow-border bg-vow-bg px-4 py-3"
          />
          <input
            aria-hidden="true"
            tabIndex={-1}
            autoComplete="off"
            name="website"
            className="absolute -left-[9999px] h-px w-px opacity-0"
          />
          <button type="submit" disabled={status === "loading"} className="vow-btn-primary min-h-12 px-6 disabled:cursor-wait disabled:opacity-50">
            {status === "loading" ? "Sending..." : "Join the waitlist"}
            <span aria-hidden>→</span>
          </button>
        </div>
      </form>

      <p className="mt-4 text-xs leading-6 text-vow-muted">
        We’ll use your email to let you know when early access is available and to share occasional VOW updates. See the <a href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</a>.
      </p>

      <div aria-live="polite" className="mt-4 min-h-6 text-sm">
        {status === "success" && (
          <p className="font-medium">Thanks — you’re on the list. {emailMessage}</p>
        )}
        {status === "duplicate" && (
          <p className="font-medium">That email is already on the list. {emailMessage}</p>
        )}
        {status === "error" && (
          <p className="text-vow-muted">We couldn’t add you right now. Please try again in a moment.</p>
        )}
      </div>
    </div>
  );
}
