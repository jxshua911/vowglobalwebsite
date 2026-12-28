import { pageHead } from "@/lib/seo";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/founder")({
  head: () => pageHead({path:"/founder",title:"VOW - Founder",description:"Meet Joshua Nathan Kasanga, founder of VOW, the goal-planning and accountability app, and the thinking behind the product."}),
  component: Founder,
});

function FounderPhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`vow-work-image relative aspect-[4/5] overflow-hidden border border-vow-border bg-vow-surface ${failed ? "vow-image-failed" : ""}`}>
      {!failed && (
        <img
          src="/founder-portrait.jpg"
          alt="Joshua Nathan Kasanga, founder of VOW"
          className="relative z-[1] block h-full w-full object-cover object-center"
          onError={() => setFailed(true)}
        />
      )}
      <div className="vow-image-fallback" aria-hidden="true">
        <span>JK</span>
      </div>
      <span className="vow-image-index">VOW / FOUNDER</span>
    </div>
  );
}

function Founder() {
  return <>
    <section className="border-b border-vow-border bg-vow-bg"><div className="container-site py-20 sm:py-28">
      <p className="vow-label">The founder</p><div className="mt-6 grid gap-12 lg:grid-cols-12 lg:items-end"><div className="lg:col-span-8"><h1 className="max-w-5xl text-[clamp(4rem,9vw,8rem)] leading-[.82] tracking-[-.045em]">Built by<br />Joshua.</h1></div><div className="lg:col-span-4"><p className="max-w-[34ch] text-lg leading-[1.75] text-vow-muted">VOW is a product built from a simple belief: having a goal is easy. Keeping your word to yourself is the harder part.</p></div></div>
    </div></section>
    <section className="vow-section-grey py-16 sm:py-24">
      <div className="container-site"><div className="grid gap-12 lg:grid-cols-12 lg:items-start"><div className="lg:col-span-6"><FounderPhoto /></div>
      <div className="lg:col-span-5 lg:col-start-8 lg:pt-2"><p className="vow-label">Joshua Nathan Kasanga</p><h2 className="mt-4 text-4xl leading-none sm:text-5xl">Founder of VOW.</h2><div className="mt-8 space-y-5 text-[1.05rem] leading-[1.85] text-vow-muted">
        <p>I'm Joshua Kasanga — a digital product designer and web developer with a deeply rooted passion for engineering and technology.</p>
        <p>I started VOW because I wanted to build something around a problem I kept coming back to: people don't usually struggle because they have goals; they struggle because they fail to turn those goals into consistent action.</p>
        <p>VOW brings planning, scheduled sessions, accountability, and review into one system. I've brought it to life with the same mindset I bring to my other work: make it useful, make it clear, and care about the details people actually experience.</p>
        <p>I'm working towards becoming a mechatronics engineer, so VOW sits at an intersection I genuinely enjoy — design, software, systems, and the discipline of turning an idea into something real.</p>
        <p>It's the kind of work I want to keep doing: taking a problem I care about, understanding it deeply, and building something that can genuinely help people.</p>
      </div><div className="mt-10 border-t border-vow-border pt-7"><p className="text-2xl leading-tight">Make your VOW.<br />Keep your VOW.</p></div>
      <div className="mt-8 border-t border-vow-border pt-6">
        <p className="vow-label">Find me online</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="https://www.instagram.com/joshuanathank" target="_blank" rel="noopener noreferrer" className="vow-btn-ghost">Instagram <span aria-hidden>↗</span></a>
          <a href="https://www.linkedin.com/in/joshuakasanga" target="_blank" rel="noopener noreferrer" className="vow-btn-ghost">LinkedIn <span aria-hidden>↗</span></a>
        </div>
      </div></div>
    </div></div></section>
    <section className="border-y border-vow-border vow-section-grey"><div className="container-site py-16 sm:py-20"><div className="grid gap-8 md:grid-cols-3">
      <div><p className="vow-label">01</p><h3 className="mt-5 text-2xl">Design</h3><p className="mt-3 leading-7 text-vow-muted">Products should feel considered, not complicated.</p></div>
      <div><p className="vow-label">02</p><h3 className="mt-5 text-2xl">Build</h3><p className="mt-3 leading-7 text-vow-muted">Ideas become meaningful when they work in the real world.</p></div>
      <div><p className="vow-label">03</p><h3 className="mt-5 text-2xl">Follow through</h3><p className="mt-3 leading-7 text-vow-muted">The best work is the work you keep showing up for.</p></div>
    </div></div></section>
    <section className="container-site py-20 sm:py-24"><div className="flex flex-col gap-8 border-t border-vow-border pt-8 md:flex-row md:items-end md:justify-between"><div><p className="vow-label">Want to talk?</p><h2 className="mt-4 text-[clamp(2.6rem,5vw,4.5rem)] leading-[.9]">Let's build something useful.</h2></div><Link to="/support" hash="contact" className="vow-btn-primary">Get in touch</Link></div></section>
  </>;
}
