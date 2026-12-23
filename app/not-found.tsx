import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you were looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="fleet-page recovery">
      <h1>Page not found.</h1>
      <p>Check the address or return to Detours.</p>
      <Link href="/" className="demo-link">Back to home</Link>
    </div>
  );
}
