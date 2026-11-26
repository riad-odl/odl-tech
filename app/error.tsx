"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <h2 className="text-foreground text-xl font-extrabold">Something went wrong</h2>
      <p className="text-muted-foreground mt-2 text-sm">
        An unexpected error occurred while loading this page.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="bg-primary rounded-lg px-4 py-2 text-xs font-bold text-white"
        >
          Try Again
        </button>
        <Link href="/" className="border-border rounded-lg border px-4 py-2 text-xs font-bold">
          Go Home
        </Link>
      </div>
    </div>
  );
}
