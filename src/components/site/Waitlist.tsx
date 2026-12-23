import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const SUPABASE_URL = "https://vqsrdausvmfjayffxiuh.supabase.co";
const SUPABASE_KEY = "sb_publishable_M6qmsILtc2ORJ_3tSe5OQg_Fv6RaTib";
const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/vow-website-chat`;

type Status = "idle" | "loading" | "success" | "duplicate" | "error";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    if (String(formData.get("website") || "").trim()) return;

    setStatus("loading");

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

      if (response.ok) {
        // Supabase is the primary waitlist record. Netlify Forms is a secondary
        // capture, so its failure must not tell someone their successful signup failed.
        try {
          await fetch("/", {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              "form-name": "vow-waitlist",
              email: email.trim().toLowerCase(),
            }).toString(),
          });
        } catch {
          // The primary Supabase signup has already succeeded.
        }
        setEmail("");
        setStatus("success");
        return;
      }

      if (response.status === 409) {
        setStatus("duplicate");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="waitlist" className="border-y border-vow-border bg-vow-surface/35 scroll-mt-24">
      <div className="container-site py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="vow-label">Coming Soon</p>
          <h2 className="mt-5 text-[clamp(2.6rem,5vw,4.5rem)] leading-[.92]">
            Join the VOW waitlist.
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] leading-[1.8] text-vow-muted">
            Join the list to hear when VOW is ready and receive updates about early access.
          </p>

          <form
            name="vow-waitlist"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="website"
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <input type="hidden" name="form-name" value="vow-waitlist" />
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
              {status === "loading" ? "Joining..." : "Join waitlist"}
            </button>
          </form>

          <div aria-live="polite" className="mt-4 min-h-6 text-sm">
            {status === "success" && (
              <p className="text-green-700">Thanks for your interest in VOW. You’re on the list.</p>
            )}
            {status === "duplicate" && (
              <p className="text-vow-muted">That email is already on the list. You’re all set — we’ll keep you updated.</p>
            )}
            {status === "error" && (
              <p className="text-red-700">Something went wrong. Please try again in a moment.</p>
            )}
          </div>
          <p className="mt-5 text-xs leading-6 text-vow-muted">
            You can read how VOW handles your information in the <a href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
