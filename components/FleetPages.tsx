import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Intro({ title, accent, children, photo, action }: {
  title: string;
  accent: string;
  children: ReactNode;
  photo?: string;
  action?: [string, string];
}) {
  return (
    <div className={photo ? "fleet-width inner-intro split-intro" : "fleet-width inner-intro"}>
      <div>
        <h1>{title} <em>{accent}</em></h1>
        <p>{children}</p>
        {action && <Link href={action[1]} className="demo-link">{action[0]} <ArrowUpRight size={17} aria-hidden /></Link>}
      </div>
      {photo && (
        <div className="inner-photo">
          <Image src={`/media/${photo}`} alt="" fill priority sizes="(max-width: 840px) 94vw, 48vw" />
        </div>
      )}
    </div>
  );
}

export function NextStep({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="fleet-width next-step">
      <h2>{title}</h2>
      <Link className="demo-link" href={href}>{label} <ArrowUpRight size={18} aria-hidden /></Link>
    </div>
  );
}

export const policies = [
  ["/privacy", "Privacy Policy"],
  ["/cookies", "Cookie Notice"],
  ["/terms", "Terms of Service"],
  ["/account-agreement", "Account Agreement"],
  ["/driver-disclosure", "Driver Disclosure"],
] as const;

export function PolicyPage({ path, title, date, children }: {
  path: string;
  title: string;
  date: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="fleet-page policy-page">
      <div className="fleet-width">
        <h1>{title}</h1>
        <p>{date}</p>
        <div className="policy-layout">
          <nav aria-label="Policies and agreements">
            {policies.map(([href, name]) =>
              <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>{name}</Link>
            )}
          </nav>
          <article>{children}</article>
        </div>
      </div>
    </div>
  );
}
