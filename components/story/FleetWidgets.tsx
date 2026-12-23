"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, ArrowRight, Radio, ClipboardCheck, Wrench, ReceiptText, MessageCircle } from "lucide-react";

export function YardFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing,setPlaying] = useState(false);
  const [failed,setFailed] = useState(false);
  useEffect(() => {
    const clip = video.current;
    if (!clip || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) clip.pause();
    });
    observer.observe(clip);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video ref={video} className="yard-film" aria-hidden="true" data-active={playing} muted playsInline loop preload="none"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}>
        <source src="/media/yard-sideload.mp4" type="video/mp4" />
      </video>
      <button type="button" className="film-toggle" disabled={failed} onClick={() => {
        const el = video.current;
        if (!el) return;
        if (el.paused) void el.play().catch(() => setFailed(true));
        else el.pause();
      }}>{playing ? <Pause size={16}/> : <Play size={16}/>}
        {failed ? "Video unavailable" : playing ? "Pause yard film" : "Play yard film"}
      </button>
    </>
  );
}

const roles = [
  [Radio, "Dispatch", "Incoming job", "Nanticoke → Woodstock", "Review the route and assign a truck."],
  [ReceiptText, "Billing", "Ticket #98879", "39.42 t received", "Confirm the rate before reviewing the settlement draft."],
  [ClipboardCheck, "Compliance", "Inspection review", "One defect reported", "Open the signed report and check the driver’s note."],
  [Wrench, "Maintenance", "Service reminder", "Truck 1408 · Oil service", "Check the odometer against the last service."],
  [MessageCircle, "Pulse", "Fleet question", "How many loads today?", "Eight recorded loads. Open the tickets to review quantities."],
] as const;

export function AgentDesk() {
  const [active,setActive] = useState(0);
  const [Icon,name,label,value,detail] = roles[active];
  return (
    <div className="agent-desk">
      <div role="group" aria-label="Select a fleet assistant">
        {roles.map(([Symbol,title],i) => <button key={title} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>
          <Symbol size={18}/>{title}<ArrowRight size={16}/>
        </button>)}
      </div>
      <div className="work-sample" aria-live="polite">
        <div key={name}><Icon size={23}/><span>Sample · {label}</span><strong>{value}</strong><p>{detail}</p></div>
      </div>
    </div>
  );
}

export function FleetCalc() {
  const [values,setValues] = useState([12,4,3]);
  const tickets = values[0]*values[1]*5;
  return (
    <div className="fleet-calc">
      <div>
        {["Trucks","Loads per truck per day","Minutes saved per ticket"].map((title,i) =>
          <label key={title}>{title}<b>{values[i]}</b>
            <input type="range" min={i === 2 ? 0 : 1} max={[150,12,15][i]} value={values[i]} onChange={e => setValues(values.map((v,j)=>i===j?Number(e.target.value):v))}/>
          </label>)}
      </div>
      <div><span>Illustrative five-day week</span><output>{(tickets * values[2]/60).toLocaleString("en-CA",{maximumFractionDigits:1})} hours</output>
        <p>Potential time saved across {tickets.toLocaleString("en-CA")} tickets, assuming one ticket per load. Adjust the minutes to match your office.</p>
      </div>
    </div>
  );
}

const records = [[8,6,2],[11,9,1],[7,7,0],[14,10,3],[12,10,1]];
export function OwnerDesk() {
  const [day,setDay] = useState(4);
  const [loads,billed,pending] = records[day];
  return (
    <div className="owner-desk">
      <div aria-live="polite"><small>Sample week · $450 per load before tax</small>
        <strong>${(billed*450).toLocaleString("en-CA")} invoiced</strong>
        <p>{loads} loads · {billed} invoiced · {loads-billed-pending} ready to bill · {pending} awaiting review</p>
      </div>
      <div role="group" aria-label="Inspect a sample day">
        {records.map(([count,invoiced],i) => <button key={i} type="button" aria-pressed={i===day} onClick={()=>setDay(i)}>
          <b>{count}</b><span style={{height: count*8}}><i style={{height: invoiced*8}}/></span>{["Mon","Tue","Wed","Thu","Fri"][i]}
        </button>)}
      </div>
    </div>
  );
}
