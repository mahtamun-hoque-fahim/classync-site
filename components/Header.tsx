import { Download } from "lucide-react";
import { Mark } from "./Mark";
import { URLS } from "@/lib/site";

const links = [
  { href: "#features", label: "Features" },
  { href: "#day", label: "Your day" },
  { href: "#web", label: "Web dashboard" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="header-bar" data-reveal>
        <a className="wordmark" href="#top" aria-label="ClasSync, back to top">
          <Mark size={28} />
          <span>ClasSync</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-sm header-cta" href={URLS.download}>
          <Download size={16} strokeWidth={2} aria-hidden="true" />
          <span>
            Download<span className="header-cta-long"> APK</span>
          </span>
        </a>
      </div>
    </header>
  );
}
