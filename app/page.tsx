import type { Metadata } from "next";
import StorySections from "@/components/story/StorySections";
import { withCanonical } from "@/lib/seo";

export const metadata: Metadata = withCanonical("/");

export default function HomePage() {
  return <StorySections />;
}
