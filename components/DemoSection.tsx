import Image from "next/image";
import ContactForm from "./ContactForm";

export default function DemoSection({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="demo" className="fleet-section demo-section">
      <Title>Bring a ticket. <em>See a demo.</em></Title>
      <p>Tell us how your fleet works. We’ll walk through dispatch, proof of delivery and billing with you.</p>
      <div className="demo-split">
        <ContactForm />
        <div><Image src="/media/weigh-station.webp" alt="A worker reviewing a ticket at an aggregate plant" fill sizes="(max-width: 767px) 100vw, 48vw" /></div>
      </div>
    </section>
  );
}
