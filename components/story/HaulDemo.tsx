"use client";

import { useState } from "react";
import { ArrowRight, Camera, Check, FileCheck2, MapPin, RotateCcw, Signal, Truck } from "lucide-react";

const journey = [
  ["Dispatch", "Assign a pickup", "Send the route and material to truck 1408. The driver sees the job on their phone.", "Assign truck 1408", "New assignment"],
  ["Route", "Follow the haul", "The driver accepts the run. With location sharing on, the office can follow the truck to Woodstock.", "Arrive at site", "On the road"],
  ["Ticket", "Record the delivery", "At the site, the driver attaches the scale ticket and records 39.42 tonnes of slag.", "Submit sample ticket", "Delivery recorded"],
  ["Invoice", "Check the rate", "Adjust the sample rate per tonne to see the invoice subtotal before tax and fuel charges.", "Start again", "Ticket submitted"],
] as const;

const route = "M378 206 L343 170 Q337 164 323 164 H278 Q269 164 263 157 L228 122 Q222 116 212 116 H156 Q145 116 137 107 L84 53";

function HaulMap({ step }: { step: number }) {
  return (
    <svg className="haul-map" viewBox="0 0 460 260" role="img" aria-label="Illustrative route from Nanticoke to Woodstock">
      <defs>
        <pattern id="roads" width="68" height="54" patternUnits="userSpaceOnUse" patternTransform="rotate(-21)">
          <rect width="68" height="54" fill="#e6e6db" />
          <rect width="31" height="23" x="3" y="3" fill="#d6e0cd" />
          <path d="M0 1H68M1 0V54M36 0V54M0 27H68" stroke="#f9f8f2" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="460" height="260" fill="url(#roads)" />
      <path d="M240 260 Q265 216 320 233 T411 217 L460 205V260Z" fill="#bed7dc"/>
      <path d="M0 20L114 139H357L460 40M42 260L316 0M248 260L301 98L460 100" stroke="#fff" strokeWidth="6" fill="none"/>
      <path d={route} stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none"/>
      <path d={route} stroke="#b94818" strokeWidth="5" strokeDasharray={step === 0 ? "8 5" : undefined} strokeLinecap="round" fill="none"/>
      {[[84,53],[378,206]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="8" fill="#271e19" stroke="white" strokeWidth="3"/>)}
      <g fontSize="16" fontWeight="600" fill="#251f1b"><text x="101" y="47">Woodstock</text><text x="282" y="221">Nanticoke</text></g>
      <g className="moving-unit" style={{offsetPath: `path("${route}")`, offsetDistance: step === 0 ? "0%" : step === 1 ? "53%" : "100%"}}>
        <circle r="20" fill="#261c18" stroke="#fff" strokeWidth="2"/>
        <Truck size={22} x="-11" y="-11" color="white" />
      </g>
    </svg>
  );
}

export default function HaulDemo() {
  const [step,setStep] = useState(0);
  const [rate,setRate] = useState(12);
  const [,title,description,action,status] = journey[step];
  const subtotal = (Math.round(3942 * rate) / 100).toFixed(2);
  function select(i: number) {
    setStep(i);
    if (i === 0) setRate(12);
  }
  return (
    <div className="haul-demo">
      <div className="haul-tabs" role="group" aria-label="Sample delivery stages">
        {journey.map(([name],i) => <button type="button" key={name} aria-pressed={step === i} onClick={() => select(i)}>
          <span>{step > i ? <Check size={14} /> : i+1}</span>{name}
        </button>)}
      </div>
      <div className="haul-stage">
        <div className="haul-glass">
          <div className="haul-desk">
            <div className="haul-top"><strong>Dispatch office</strong><small>Sample data</small></div>
            <HaulMap step={step} />
            <div className="haul-data"><div><small>Unit</small><b>1408</b></div><div><small>Weight</small><b>{step >= 2 ? "39.42 t" : "Pending"}</b></div>
              <div><small>Subtotal</small><b>{step === 3 ? "$"+subtotal : "Pending"}</b></div>
            </div>
          </div>
          <div className="haul-phone">
            <div className="phone-bar">7:30 <i/><Signal size={14}/></div>
            <small>Driver · 1408</small>
            <strong>{status}</strong>
            <div className="phone-ticket" key={step}>
              {step < 2 ? <MapPin/> : step === 2 ? <Camera/> : <FileCheck2/>}
              {step < 2 ? <><b>Nanticoke</b>Pickup<b>Woodstock</b>Drop-off</> : <><b>Ticket #98879</b>Woodstock<b>39.42 t</b>Slag</>}
            </div>
          </div>
        </div>
        <div className="haul-guide">
          <div aria-live="polite"><h3>{title}</h3><p>{description}</p></div>
          {step === 3 && <label className="haul-rate">Rate per tonne <b>${rate.toFixed(2)}</b>
            <input type="range" min="6" max="30" step=".5" value={rate} onChange={e => setRate(Number(e.target.value))}/>
            <output>39.42 t × ${rate.toFixed(2)} = ${subtotal}</output>
          </label>}
          <button type="button" className="demo-link" onClick={() => select((step+1)%4)}>{action}{step === 3 ? <RotateCcw size={16}/> : <ArrowRight size={16}/>}</button>
        </div>
      </div>
    </div>
  );
}
