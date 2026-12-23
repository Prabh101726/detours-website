import Image from "next/image";
import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Intro, NextStep } from "@/components/FleetPages";

export const metadata: Metadata = withCanonical("/features", {
  title: "Fleet Management Features for Ontario Trucking",
  description:
    "Dispatch, proof of delivery, fuel tracking, driver payroll, HST invoicing, and MTO pre-trip inspections in one app for growing Ontario fleets.",
});

const groups = [
  { title: "On the road", photo: "yard-sideload.jpg", rows: [
    ["Dispatch and routing", "Send the pickup, drop-off, material and time to the assigned driver."],
    ["Location sharing", "Find the last reported position and speed of a truck when the driver enables tracking."],
    ["Haul cycles", "Follow trips between plant and site. Review cycle counts and tonnes moved by each truck."],
  ] },
  { title: "At the scale", photo: "cab-ticket.webp", rows: [
    ["Proof of delivery", "Photograph the scale ticket, enter the weight and attach it to the customer and route."],
    ["Customer invoices", "Build invoices from approved loads. Review rates, fuel surcharges and HST before exporting a PDF."],
    ["Hauler settlements", "Review driver payroll separately from owner-operator pay and export a statement for the selected period."],
  ] },
  { title: "Back in the yard", photo: "weigh-station.webp", rows: [
    ["Pre-trip inspections", "Record inspection results and a driver signature on the phone. Find a past inspection when you need it."],
    ["Fuel tracking", "Record fuel purchases against the truck and review expense history in the office."],
    ["Maintenance", "Keep a service log for each unit and check upcoming work before putting a truck on the schedule."],
  ] },
];

export default function FeaturesPage() {
  return (
    <div className="fleet-page inner-page">
      <Intro title="Tools for every stop" accent="along the route.">
        From the first truck check to the customer invoice, see what drivers and fleet owners can do in Detours.
      </Intro>
      {groups.map(({title, photo, rows}, index) => (
        <section className="fleet-width feature-row" key={title}>
          <div className="inner-photo">
            <Image src={`/media/${photo}`} fill alt="" priority={index === 0} sizes="(max-width: 840px) 94vw, 47vw" />
          </div>
          <div><h2>{title}</h2>
            {rows.map(([name, description]) => (
              <details key={name} open={name === rows[0][0]}>
                <summary>{name}</summary><p>{description}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <NextStep title="See a delivery from both sides." href="/screens" label="Take the app tour" />
    </div>
  );
}
