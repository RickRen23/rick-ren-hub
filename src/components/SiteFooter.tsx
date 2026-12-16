import { siteConfig } from "@/content/site";
import { OrbitMark } from "./Icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid footer-grid-solo">
        <div className="footer-brand">
          <OrbitMark width={26} height={26} aria-hidden="true" />
          <div>
            <p className="footer-name">{siteConfig.name}</p>
            <p className="footer-note">Keep a little light on.</p>
          </div>
        </div>

        <div className="footer-meta">
          <p>Set in Newsreader &amp; Instrument Sans.</p>
          <p>Built with Next.js. No tracking, no noise.</p>
          <p className="footer-copy">
            © {siteConfig.copyrightYear} {siteConfig.name}
          </p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>{siteConfig.location}</span>
        <span>Every path is on the map.</span>
      </div>
    </footer>
  );
}
