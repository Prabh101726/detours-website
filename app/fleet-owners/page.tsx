import { OwnerDesk } from "@/components/story/FleetWidgets";
import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Intro, NextStep } from "@/components/FleetPages";

export const metadata: Metadata = withCanonical("/fleet-owners", {
  title: "For Fleet Owners — One App for the Whole Fleet",
  description:
    "Replace the whiteboard, paper tickets, and office admin. POD, invoicing, payroll, live tracking, and AI agents for Ontario gravel and dump fleets.",
});

const closeDay = [
  ["Confirm", "Match the ticket to the customer and check both the billing rate and the hauler rate."],
  ["Invoice", "Group approved work by customer. Check fuel surcharges and HST before sharing the PDF."],
  ["Pay", "Review driver payroll and owner-operator settlements. Record payment separately from customer billing."],
];

export default function FleetOwners() {
  return (
    <div className="fleet-page inner-page">
      <Intro title="What’s left" accent="after the last load?" photo="fleet-road.webp" action={["See the owner workflow", "#close-day"]}>
        See which trucks are out, which tickets have arrived and which loads still need a rate before you invoice.
      </Intro>
      <section className="fleet-section">
        <h2>A week <em>in the office.</em></h2>
        <p>Choose a day to inspect the sample totals. The solid portion of each bar shows invoiced loads.</p>
        <div data-widget="owner"><OwnerDesk /></div>
      </section>
      <section id="close-day" className="fleet-section owner-review">
        <div>
          <h2>Close the day <em>in three steps.</em></h2>
          <p>Open Close Day on your iPhone to see the work waiting for you. Follow each item back to the ticket or settlement behind it.</p>
        </div>
        <ol className="review-list">
          {closeDay.map(([title, description], i) => (
            <li key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>
          ))}
        </ol>
      </section>
      <section className="fleet-section">
        <h2>Before tomorrow’s <em>first dispatch.</em></h2>
        <div className="office-pair">
          <article><h3>Check the trucks</h3><p>Read signed inspections alongside reported defects. Check the odometer and service history before assigning the next job.</p></article>
          <article><h3>Plan the next haul</h3><p>Review completed cycles, tonnes moved and the route each truck covered. Assign the next pickup with the material and destination attached.</p></article>
        </div>
      </section>
      <NextStep title="Start with one route and two drivers." href="/pricing" label="Explore the trial" />
    </div>
  );
}
