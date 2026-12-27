import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-vow-border bg-vow-bg text-vow-ink">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-vow-muted">{site.tagline}</p>
          </div>
          <nav aria-label="VOW">
            <p className="vow-label">VOW</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="https://www.instagram.com/vowglobal" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@vowglobal" target="_blank" rel="noopener noreferrer">TikTok</a></li>
              <li><a href="https://www.linkedin.com/company/vow-global" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </nav>
          <nav aria-label="Explore">
            <p className="vow-label">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/support">Support</Link></li>
              <li><Link to="/early-access">Get early access</Link></li>
            </ul>
          </nav>
          <nav aria-label="Founder">
            <p className="vow-label">Founder</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/founder">About the Founder</Link></li>
              <li><a href="https://www.instagram.com/joshuanathank" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.linkedin.com/in/joshuakasanga" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <p className="vow-label">Legal</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/legal">Legal documents</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-services">Terms of Service</Link></li>
              <li><Link to="/eula">EULA</Link></li>
              <li><Link to="/copyright">Copyright / DMCA</Link></li>
              <li><Link to="/account-deletion">Account deletion</Link></li>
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
