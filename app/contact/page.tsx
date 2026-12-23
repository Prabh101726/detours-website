// app/contact/page.tsx
import type { Metadata } from "next";
import DemoSection from "@/components/DemoSection";
import { withCanonical } from "@/lib/seo";

export const metadata: Metadata = withCanonical("/contact", {
  title: "Book a Fleet Management Demo",
  description:
    "Book a demo of Detours or send us a message about your Ontario fleet. We reply within 1 business day, or email contact@detours-app.com.",
});

export default function ContactPage() {
  return <div className="fleet-page"><DemoSection standalone /></div>;
}
