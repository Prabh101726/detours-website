"use client";
import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Forward to your observability tool of choice
    console.error(error);
  }, [error]);

  return (
    <div className="fleet-page recovery">
      <h1>We hit a bump.</h1>
      <p>This page couldn’t load. Try again or go back to the homepage.</p>
      <button type="button" className="demo-link" onClick={reset}>Try again</button>
      <Link className="ml-6 underline" href="/">Go home</Link>
      {error.digest && <p>Ref: {error.digest}</p>}
    </div>
  );
}
