import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Intro, NextStep } from "@/components/FleetPages";

export const metadata: Metadata = withCanonical("/about", {
  title: "Built in Ontario, for Ontario Trucking Fleets",
  description:
    "Detours is fleet management software built in Ontario for Ontario trucking fleets. CAD pricing, HST built in, MTO compliance, and an app made for drivers.",
});

export default function AboutPage() {
  return (
    <div className="fleet-page inner-page">
      <Intro title="Built in Ontario." accent="For the people who haul it." photo="weigh-station.webp" action={["Meet the product", "/screens"]}>
        Detours grew out of watching fleet owners match messages, spreadsheets and paper tickets long after the trucks were parked.
      </Intro>
      <section className="fleet-section owner-review">
        <h2>Why start with <em>a scale ticket?</em></h2>
        <div className="reading-copy">
          <p>One slip of paper answers three questions. What did the driver deliver? What should the customer pay? What does the hauler earn?</p>
          <p>When that ticket stays in a cab overnight, the office has to wait. Detours lets the driver send a photo and the load details from the delivery site. The office can check the rates while the job is still fresh.</p>
          <p>That’s the idea behind Detours Fleet Ops, a registered business name of SRV Freight Inc. We build for Ontario’s gravel, dump truck and live-bottom fleets, with HST invoicing and signed pre-trip records built into the workday.</p>
        </div>
      </section>
      <NextStep title="What slows your fleet down?" href="/contact" label="Talk to us" />
    </div>
  );
}
