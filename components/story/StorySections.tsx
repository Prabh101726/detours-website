import HaulDemo from "./HaulDemo";
import { YardFilm, AgentDesk, OwnerDesk } from "./FleetWidgets";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Truck, MapPinned, ClipboardCheck, ReceiptText, Fuel, Wrench } from "lucide-react";
import DemoSection from "../DemoSection";
import LoadExample from "./LoadExample";

const tools = [
  [Truck, "Dispatch", "Assign the truck, material and pickup time. The driver gets the job on their phone."],
  [MapPinned, "Fleet map", "See the last reported location of trucks whose drivers have enabled sharing."],
  [ClipboardCheck, "Pre-trip checks", "Keep the inspection, driver signature and reported defects together."],
  [Fuel, "Fuel records", "Look up fuel purchases by truck when you review operating costs."],
  [Wrench, "Maintenance", "Check service history before scheduling the next visit to the shop."],
  [ReceiptText, "Hauler pay", "Review employee and owner-operator settlements separately from customer invoices."],
] as const;

export default function StorySections() {
  return (
    <div className="fleet-page">
      <section className="fleet-hero">
        <Image src="/media/quarry-sunset.webp" alt="" fill priority sizes="100vw" />
        <div data-widget="film"><YardFilm /></div>
        <div className="fleet-width fleet-opening">
          <div className="fleet-heading">
            <h1>The operating system{" "}<br />for aggregate fleets<span>.</span></h1>
            <a className="tour-jump" href="#dispatch">Try a sample delivery <ArrowUpRight size={17} aria-hidden /></a>
          </div>
          <div className="fleet-aside">
            <LoadExample />
            <p>Dispatch trucks, collect tickets and invoice loads in one iPhone app for Ontario aggregate fleets.</p>
            <div className="fleet-actions">
              <a className="demo-link" href="#demo">Book a demo <ArrowUpRight size={16} aria-hidden /></a>
              <Link href="/screens">See the app</Link>
            </div>
          </div>
          <div className="fleet-strip">
            {["Gravel", "Sand", "Crushed stone", "Asphalt", "Slag"].map(name => <span key={name}>{name}</span>)}
          </div>
        </div>
      </section>

      <section className="fleet-section" id="dispatch">
        <h2>One load, <em>from pickup to invoice.</em></h2>
        <p>Follow a sample delivery from Nanticoke to Woodstock.</p>
        <div data-widget="haul"><HaulDemo /></div>
      </section>

      <section className="fleet-section">
        <h2>From the yard <em>to the office.</em></h2>
        <div className="fleet-photos">
          {([
            ["weigh-station.webp", "For fleet owners", "/fleet-owners"],
            ["yard-sideload.jpg", "Driver tools", "/screens"],
            ["cab-ticket.webp", "Billing and reporting", "/features"],
          ] as const).map(([src,name,href]) => (
            <Link key={href} href={href}>
              <Image src={`/media/${src}`} alt="" fill sizes="(max-width: 767px) 100vw, 50vw" />
              <span>{name}<ArrowUpRight size={19} aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="fleet-section">
        <h2>What your fleet needs <em>every day.</em></h2>
        <div className="fleet-tools">
          {tools.map(([Icon,title,body]) => (
            <article key={title}><Icon size={23} aria-hidden /><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
        <Link className="fleet-more" href="/features">Explore all features <ArrowUpRight size={18} aria-hidden /></Link>
      </section>
      <section className="fleet-section">
        <h2>Five assistants. <em>You make the call.</em></h2>
        <p>Choose a role to explore a sample task and see what needs your review.</p>
        <div data-widget="agents"><AgentDesk /></div>
        <Link className="fleet-more" href="/ai-automation">Explore automation <ArrowUpRight size={18} aria-hidden /></Link>
      </section>
      <section className="fleet-section">
        <h2>Which loads <em>still need billing?</em></h2>
        <p>Pick a day to compare invoiced loads with the rest of the day’s work.</p>
        <div data-widget="owner"><OwnerDesk /></div>
      </section>
      <DemoSection />
    </div>
  );
}
