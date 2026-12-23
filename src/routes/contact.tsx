import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const SUPABASE_URL = "https://vqsrdausvmfjayffxiuh.supabase.co";
const SUPABASE_KEY = "sb_publishable_M6qmsILtc2ORJ_3tSe5OQg_Fv6RaTib";
const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/vow-website-chat`;

type Status = "idle" | "loading" | "success" | "error";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact VOW",
      description:
        "Contact VOW with a general enquiry, feedback, collaboration or partnership idea.",
    }),
  component: ContactPage,
});

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [emailSent, setEmailSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const enquiryType = String(data.get("enquiryType") || "").trim();
    const message = String(data.get("message") || "").trim();
    const website = String(data.get("website") || "");

    if (website.trim()) return;
    if (
      name.length < 1 ||
      name.length > 100 ||
      email.length > 240 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      enquiryType.length < 1 ||
      enquiryType.length > 80 ||
      message.length < 10 ||
      message.length > 4000
    ) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "contact",
          name,
          email,
          subject: `Website enquiry — ${enquiryType}`,
          message,
          website,
        }),
      });

      if (!response.ok) throw new Error("Contact submission failed");

      const result = await response.json();
      form.reset();
      setEmailSent(result.email_sent === true);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <header className="border-b border-vow-border vow-surface-grey">
        <div className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16 lg:py-24">
          <div>
            <p className="vow-label">VOW / Contact</p>
            <h1 className="mt-4 max-w-3xl text-6xl leading-[.92] sm:text-8xl">
              Start a conversation.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-vow-muted sm:text-lg">
              Have a question, an idea, feedback or a collaboration in mind? We’d be glad to hear what you’re thinking.
            </p>
          </div>
          <div className="border border-vow-border bg-vow-bg p-6 sm:p-8">
            <p className="vow-label">A note about support</p>
            <p className="mt-3 leading-7 text-vow-muted">
              For help with your account, sign-in, subscriptions or a technical issue, visit the dedicated Support page.
            </p>
            <a href="/support" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
              Go to Support <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main className="vow-section-grey py-14 sm:py-20 lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-12">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="vow-label">General enquiries</p>
            <h2 className="mt-4 text-4xl leading-[1.02] sm:text-5xl">
              What would you like to talk about?
            </h2>
            <p className="mt-5 max-w-md leading-7 text-vow-muted">
              This page is for general questions, feedback, partnerships and collaborations, and business or media enquiries.
            </p>
            <div className="mt-8 border border-vow-border bg-vow-bg p-5">
              <p className="vow-label">Prefer email?</p>
              <a
                href={`mailto:${site.supportEmail}`}
                className="mt-3 inline-block break-all text-base font-semibold underline underline-offset-4"
              >
                {site.supportEmail}
              </a>
              <p className="mt-3 text-sm leading-6 text-vow-muted">
                You can contact the VOW team directly at this address.
              </p>
            </div>
          </aside>

          <section className="border border-vow-border bg-vow-bg p-5 sm:p-8 lg:p-10">
            <div className="mb-8 border-b border-vow-border pb-5">
              <p className="vow-label">Send an enquiry</p>
              <h3 className="mt-2 text-2xl sm:text-3xl">Tell us a little about it.</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-vow-muted">
                Share only the details needed to understand your enquiry. Please do not include passwords or sensitive account information.
              </p>
            </div>

            {status === "success" && (
              <div role="status" className="mb-7 border border-vow-border bg-vow-surface p-5">
                <p className="font-semibold">Your enquiry was submitted.</p>
                <p className="mt-1 text-sm leading-6 text-vow-muted">
                  {emailSent
                    ? "The VOW team’s contact inbox was notified."
                    : <>Your enquiry was saved, but an email notification could not be confirmed. You can also write to <a className="underline underline-offset-4" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</>}
                }
                </p>
              </div>
            )}
            {status === "error" && (
              <div role="alert" className="mb-7 border border-vow-border bg-vow-surface p-5">
                <p className="font-semibold">Your enquiry couldn’t be submitted.</p>
                <p className="mt-1 text-sm leading-6 text-vow-muted">
                  Please try again or email <a className="underline underline-offset-4" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
                </p>
              </div>
            )}

            <form onSubmit={submit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="vow-label">Name</span>
                  <input required maxLength={100} name="name" autoComplete="name" className="vow-field" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="vow-label">Email address</span>
                  <input required maxLength={240} type="email" name="email" autoComplete="email" className="vow-field" placeholder="you@example.com" />
                </label>
              </div>
              <label className="block">
                <span className="vow-label">What is your enquiry about?</span>
                <select required name="enquiryType" defaultValue="" className="vow-field">
                  <option value="" disabled>Select a topic</option>
                  <option value="General question">General question</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Partnership or collaboration">Partnership or collaboration</option>
                  <option value="Business or media enquiry">Business or media enquiry</option>
                  <option value="Other">Something else</option>
                </select>
              </label>
              <label className="block">
                <span className="vow-label">Message</span>
                <textarea required minLength={10} maxLength={4000} name="message" rows={7} className="vow-field resize-y leading-7" placeholder="What would you like us to know?" />
              </label>
              <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden opacity-0">
                Leave this field empty
                <input tabIndex={-1} autoComplete="off" name="website" />
              </label>
              <div className="flex flex-col gap-4 border-t border-vow-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-5 text-vow-muted">
                  By submitting, you’re asking VOW to respond to this enquiry. See our <a href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</a>.
                </p>
                <button type="submit" disabled={status === "loading"} className="vow-btn-primary inline-flex items-center justify-center gap-3 disabled:cursor-wait disabled:opacity-50">
                  {status === "loading" ? "Sending..." : "Send enquiry"} <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}
