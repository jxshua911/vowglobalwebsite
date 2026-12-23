import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Waitlist } from "@/components/site/Waitlist";

export const Route = createFileRoute("/early-access")({
  head: () => pageHead({
    path: "/early-access",
    title: "Get early access to VOW",
    description: "Be among the first to try VOW, a goal-planning app that turns what matters to you into practical next steps.",
  }),
  component: EarlyAccessPage,
});

function EarlyAccessPage() {
  return (
    <>
      <header className="border-b border-vow-border vow-surface-grey">
        <div className="container-site py-20 sm:py-24">
          <p className="vow-label">VOW / Early Access</p>
          <h1 className="mt-4 max-w-5xl text-5xl leading-[.96] sm:text-7xl">There’s something you’ve been wanting to start.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-7 text-vow-muted">
            You do not need every step figured out before you begin. VOW helps turn a goal that matters into a practical plan you can work through. Leave your email below and we’ll let you know when early access is available.
          </p>
          <a href="#waitlist" className="vow-btn-primary mt-8">
            Get early access <span aria-hidden="true">↓</span>
          </a>
        </div>
      </header>

      <Waitlist />

      <section className="border-t border-vow-border bg-vow-bg">
        <div className="container-site py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="vow-label !text-vow-ink">A little more clarity for what matters.</p>
              <h2 className="mt-5 max-w-4xl text-[clamp(2.8rem,6vw,5.8rem)] leading-[.88] text-vow-ink">A next step, when you’re ready.</h2>
            </div>
            <p className="max-w-xl leading-[1.8] text-vow-ink/70 lg:col-span-5 lg:pb-1">
              VOW helps you shape a goal into practical steps, give those steps a place in your week and review your progress as you go.
            </p>
          </div>
        </div>
      </section>
      <section className="border-t border-vow-border bg-vow-bg">
        <div className="container-site py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="vow-label">A few questions</p>
              <h2 className="mt-4 max-w-md text-[clamp(2.5rem,5vw,4.5rem)] leading-[.94]">Before you join.</h2>
              <p className="mt-5 max-w-sm leading-7 text-vow-muted">A little more about VOW and how early access works.</p>
            </div>
            <div className="divide-y divide-vow-border border-y border-vow-border">
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  What is VOW?
                  <span aria-hidden="true" className="text-2xl text-vow-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-vow-muted">VOW is a goal-planning app. It turns what you want to achieve into a personalised, step-by-step plan, so you can see what to do, how to approach it and what comes next.</p>
              </details>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  What kinds of goals can I work on?
                  <span aria-hidden="true" className="text-2xl text-vow-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-vow-muted">That depends on what matters to you. Your goal might relate to study, sport, a creative project, business or personal growth. VOW is designed to help you plan around your own direction.</p>
              </details>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  Is VOW available now?
                  <span aria-hidden="true" className="text-2xl text-vow-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-vow-muted">VOW is preparing for launch. Leave your email above and we’ll let you know when early access opens.</p>
              </details>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  What happens when I join the waitlist?
                  <span aria-hidden="true" className="text-2xl text-vow-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-vow-muted">Your email is added to our launch list so we can contact you about VOW’s availability and early-access updates. It does not create a VOW app account.</p>
              </details>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-5 border-t border-vow-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-vow-muted">You can start with one thing that matters to you. The rest can become clearer along the way.</p>
            <a href="#waitlist" className="vow-btn-primary">Request early access <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

    </>
  );
}
