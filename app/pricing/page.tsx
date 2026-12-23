import { FleetCalc } from "@/components/story/FleetWidgets";
import { TRIAL_DAYS } from "@/lib/trial";
import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Intro, NextStep } from "@/components/FleetPages";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = withCanonical("/pricing", {
  title: "Pricing for Ontario Trucking Fleets",
  description:
    `Start with a ${TRIAL_DAYS}-day free trial of Detours: unlimited drivers, dispatch, POD, fuel tracking, payroll, and HST invoicing. No credit card required.`,
});

const stripeLink = process.env.NEXT_PUBLIC_STRIPE_PRO_LINK || "";

const plans = [
  {
    name: "Free Trial",
    price: "$0",
    period: `for ${TRIAL_DAYS} days`,
    description: "Full access. No credit card required.",
    features: [
      "Unlimited drivers",
      "Dispatch & POD",
      "Fuel tracking",
      "Driver payroll",
      "HST invoicing",
      "Pre-trip inspections",
    ],
    cta: "Start Free Trial",
    ctaHref: "/contact",
    external: false,
    highlight: false,
  },
  {
    name: "Pro",
    price: "Contact us",
    period: "for monthly pricing",
    description: "For growing Ontario fleets ready to go full-time.",
    features: [
      "Everything in Free Trial",
      "Unlimited trucks",
      "PDF exports (POD + Invoice)",
      "Priority support",
      "Ontario compliance updates",
    ],
    cta: stripeLink ? "Subscribe Now" : "Book a Demo",
    ctaHref: stripeLink || "/contact",
    external: !!stripeLink,
    highlight: true,
  },
];

export default function PricingPage() {
  return (
    <div className="fleet-page inner-page">
      <Intro title="Try Detours for" accent={`${TRIAL_DAYS} days.`}>
        Run a route with your drivers and review the tickets together. No credit card required.
      </Intro>
      <div className="fleet-width plan-grid">
        {plans.map(plan => (
          <section key={plan.name} className={plan.highlight ? "plan pro" : "plan"}>
            <h2>{plan.name}</h2>
            <p className="plan-price">{plan.price} <span>{plan.period}</span></p>
            <p>{plan.description}</p>
            <ul>{plan.features.map(item => <li key={item}><Check size={18} aria-hidden />{item}</li>)}</ul>
            {plan.external
              ? <a href={plan.ctaHref} className="demo-link" target="_blank" rel="noopener noreferrer">{plan.cta}</a>
              : <Link href={plan.ctaHref} className="demo-link">{plan.cta}</Link>}
          </section>
        ))}
      </div>
      <section className="fleet-section">
        <h2>How much time <em>goes into tickets?</em></h2>
        <p>Estimate the office time you could save with your own assumptions. The result is an example, and Pro pricing is quoted separately.</p>
        <div data-widget="calc"><FleetCalc /></div>
      </section>
      <NextStep title="Have questions about your fleet?" href="/contact" label="Discuss pricing" />
    </div>
  );
}
