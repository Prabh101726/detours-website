import { AgentDesk } from "@/components/story/FleetWidgets";
import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Intro, NextStep } from "@/components/FleetPages";

export const metadata: Metadata = withCanonical("/ai-automation", {
  title: "AI Automation for Fleet Billing and POD",
  description:
    "See how Detours supports dispatch, ticket review, settlement drafts, inspections and maintenance reporting for Ontario fleets.",
});

export default function AutomationPage() {
  return (
    <div className="fleet-page inner-page">
      <Intro title="A shorter path" accent="from ticket to billing." photo="cab-ticket.webp" action={["Follow an example", "#example"]}>
        Let Detours organize the work after delivery. Your team checks the ticket, confirms the rate and decides when to send the invoice.
      </Intro>
      <section id="example" className="fleet-section owner-review">
        <div><h2>Where does <em>the owner step in?</em></h2>
          <p>In this example, the driver has recorded a weight, but the route rate still needs confirmation. The invoice stays with the office for review.</p>
        </div>
        <div className="work-sample">
          <div><span>Example · Ticket #98879</span><strong>Nanticoke to Woodstock</strong>
            <dl>{[["Ticket photo","Received"],["Weight","39.42 t"],["Customer rate","Review needed"],["Invoice","Pending"]].map(([term,value]) =>
              <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
            )}</dl>
          </div>
        </div>
      </section>
      <section className="fleet-section">
        <h2>Five assistants. <em>One fleet.</em></h2>
        <p>Select an assistant to see a sample request and the next step for the office.</p>
        <div data-widget="agents"><AgentDesk /></div>
      </section>
      <NextStep title="See how owners review the day." href="/fleet-owners" label="For fleet owners" />
    </div>
  );
}
