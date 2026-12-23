import { TRIAL_DAYS } from "@/lib/trial";
import { policies } from "./FleetPages";
import Link from "next/link";

const navLinks = [
  { href: "/fleet-owners", label: "For owners" },
  { href: "/features", label: "Features" },
  { href: "/screens", label: "App tour" },
  { href: "/ai-automation", label: "Automation" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer aria-label="Site footer" className="fleet-footer">
      <div className="fleet-width">
        <div className="fleet-end">
          <h2>See Detours at work.</h2>
          <p>Ask about a guided {TRIAL_DAYS}-day trial for your fleet.</p>
          <Link className="demo-link" href="/contact">Book a demo</Link>
        </div>
        <div className="fleet-directory">
          <div><Link href="/" className="yard-brand">Detours<span aria-hidden>.</span></Link>
            <p>Fleet operations for Ontario aggregate haulers.</p>
          </div>
          <nav aria-label="Footer"><strong>Explore</strong>
            {navLinks.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
          <nav aria-label="Legal"><strong>Legal</strong>
            {policies.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}
          </nav>
          <div><strong>Get in touch</strong>
            <a href="mailto:contact@detours-app.com">contact@detours-app.com</a>
            <a href="https://apps.apple.com/app/id6769499953">Download on the App Store</a>
          </div>
        </div>
        <p>© {new Date().getFullYear()} SRV Freight Inc. Detours Fleet Ops is a registered business name of SRV Freight Inc.</p>
      </div>
    </footer>
  );
}
