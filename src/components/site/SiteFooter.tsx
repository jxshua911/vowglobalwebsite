import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { site } from "@/content/site";

export function SiteFooter() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const showContactLink = !["/founder", "/terms", "/terms-and-services"].includes(pathname);
  const footerTagline = showContactLink
    ? "A clearer next step for the goals that matter to you."
    : site.tagline;

  return (
    <footer className="border-t border-vow-border bg-vow-bg text-vow-ink">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-vow-muted">{footerTagline}</p>
            <a href="https://www.instagram.com/vowglobal" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">
              Instagram · @vowglobal <span aria-hidden="true">↗</span>
            </a>
          </div>
          <nav>
            <p className="vow-label">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/founder">Founder</Link></li>
              <li><Link to="/support">Support</Link></li>
              {showContactLink && <li><Link to="/contact">Contact</Link></li>}
              <li><Link to="/early-access">Get early access</Link></li>
            </ul>
          </nav>
          <nav>
            <p className="vow-label">Legal</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/legal">Legal documents</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-services">Terms of Service</Link></li>
              <li><Link to="/eula">EULA</Link></li>
              <li><Link to="/copyright">Copyright and intellectual property</Link></li>
              <li><Link to="/account-deletion">Account deletion</Link></li>
              <li><Link to="/support">Support</Link></li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 border-t border-vow-border pt-6 text-xs text-vow-muted">
          <p>© 2026 VOW. All rights reserved.</p>
          <p className="mt-2">Designed and Developed by Joshua Nathan Kasanga</p>
        </div>
      </div>
    </footer>
  );
}
