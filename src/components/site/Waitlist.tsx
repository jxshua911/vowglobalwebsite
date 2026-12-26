import { useState, type FormEvent } from "react";

const SUPABASE_URL = "https://vqsrdausvmfjayffxiuh.supabase.co";
const SUPABASE_KEY = "sb_publishable_M6qmsILtc2ORJ_3tSe5OQg_Fv6RaTib";
const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/vow-website-chat`;

type Status = "idle" | "loading" | "success" | "duplicate" | "error";
type EmailStatus = "pending" | "sending" | "accepted" | "failed" | null;

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [emailStatus, setEmailStatus] = useState<EmailStatus>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
          source: "website-early-access",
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
    <section id="waitlist" className="border-y border-vow-border bg-vow-surface/35 scroll-mt-24">
      <div className="container-site py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="vow-label">Coming Soon</p>
          <h2 className="mt-5 text-[clamp(2.6rem,5vw,4.5rem)] leading-[.92]">
            Be among the first to try VOW.
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] leading-[1.8] text-vow-muted">
            Get updates on VOW’s progress and hear when early access opens.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <label className="sr-only" htmlFor="vow-waitlist-email">Email address</label>
            <input
              id="vow-waitlist-email"
              type="email"
              name="email"
              placeholder="your@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={status === "loading"}
              required
              autoComplete="email"
              className="vow-field mt-0 flex-1 sm:max-w-xs"
            />
            <input
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              name="website"
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="vow-btn-primary whitespace-nowrap disabled:opacity-50"
            >
              {status === "loading" ? "Sending..." : "Join the waitlist"}
            </button>
          </form>

          <div aria-live="polite" className="mt-4 min-h-6 text-sm">
            {status === "success" && (
              <p className="text-green-700">Thanks — you’re on the list. {emailMessage}</p>
            )}
            {status === "duplicate" && (
              <p className="text-vow-muted">That email is already on the list. {emailMessage}</p>
            )}
            {status === "error" && (
              <p className="text-red-700">Something went wrong. Please try again in a moment.</p>
            )}
          </div>
          <p className="mt-5 text-xs leading-6 text-vow-muted">
            We’ll use your email for VOW availability and early-access updates. See the <a href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
