"use client";

import { useState } from "react";
import { Check, FileText, Truck, ArrowRight } from "lucide-react";

const stages = [
  { title: "Pickup assigned", note: "Collect slag in Nanticoke at 7:30 am. Deliver to the Woodstock yard.", file: "Dispatch · Truck 1408" },
  { title: "Scale ticket received", note: "Truck 1408 delivered 39.42 tonnes. The driver attached a photo of the ticket.", file: "Scale ticket #98879" },
  { title: "Ready for rate review", note: "Confirm the customer rate and fuel surcharge before preparing the invoice.", file: "39.42 t × $12.00 per tonne" },
];

export default function LoadExample() {
  const [step, setStep] = useState(0);
  const stage = stages[step];
  return (
    <div className="load-example" aria-label="Sample load walkthrough" role="group">
      <div className="load-note" aria-live="polite">
        <small><Truck size={17} aria-hidden /> Sample load · 1408</small>
        <div key={step}>
          <strong>{stage.title}</strong>
          <p>{stage.note}</p>
          <span><FileText size={14} aria-hidden />{stage.file}</span>
        </div>
      </div>
      <div className="load-steps">
        {["Dispatch","Ticket","Review"].map((name, i) => (
          <button key={name} type="button" aria-pressed={i === step} onClick={() => setStep(i)}>
            {i < step ? <Check size={15} aria-hidden /> : i + 1} {name}
          </button>
        ))}
        <button type="button" aria-label={step === 2 ? "Restart sample load" : "Next sample step"} onClick={() => setStep((step + 1) % stages.length)}><ArrowRight size={17} /></button>
      </div>
    </div>
  );
}
