import HaulDemo from "@/components/story/HaulDemo";
import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Intro, NextStep } from "@/components/FleetPages";

export const metadata: Metadata = withCanonical("/screens", {
  title: "Driver to Owner App Screens and Live Workflow",
  description:
    "See how driver updates, delivery checkpoints, and proof of delivery uploads flow from the phone to the owner dashboard in real time in Detours.",
});

const stages = [
  ["Dispatch", "Pickup assigned", "Truck 1408 · 7:30 am", "Accept the job and check the pickup location.", "Track the assignment", "Nanticoke → Woodstock", "See which driver has accepted the job."],
  ["Delivery", "Scale ticket #98879", "Slag · 39.42 t", "Photograph the ticket and enter the delivered weight.", "Check the delivery", "39.42 tonnes received", "Match the driver’s photo to the route and review the rate."],
  ["Billing", "Delivery history", "Ticket #98879 · Submitted", "Find the ticket in the delivery record.", "Prepare the invoice", "39.42 t × $12.00 = $473.04", "Check the subtotal before fuel surcharge and HST."],
];

export default function ScreensPage() {
  return (
    <div className="fleet-page inner-page">
      <Intro title="One delivery." accent="Two views.">
        Choose a stage to compare what the driver records with what the office sees. This walkthrough uses sample data.
      </Intro>
      <div className="fleet-width" data-widget="haul"><HaulDemo /></div>
      <h2 className="fleet-width tour-heading">The handoff at each stage</h2>
      <div className="fleet-width tour">
        {stages.map(([stage, driver, pickup, instruction, owner, details, review], i) => (
          <details key={stage} name="tour" open={i === 0}>
            <summary>0{i + 1} &nbsp; {stage}</summary>
            <div className="tour-panels">
              {[[driver,pickup,instruction],[owner,details,review]].map(([title, data, note], side) => (
                <div key={title} className="work-sample"><div>
                  <span>{side ? "Fleet owner" : "Driver"}</span>
                  <strong>{title}</strong><b>{data}</b><p>{note}</p>
                </div></div>
              ))}
            </div>
          </details>
        ))}
      </div>
      <NextStep title="Already have a fleet account?" href="https://apps.apple.com/app/id6769499953" label="Download on the App Store" />
    </div>
  );
}
