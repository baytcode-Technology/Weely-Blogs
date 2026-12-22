"use client";

export default function PublicError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-2xl border border-line bg-card px-6 py-16 text-center">
      <h1 className="font-serif text-4xl leading-snug text-primary">This page could not be loaded</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The library is unavailable just now. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
      >
        Try again
      </button>
    </div>
  );
}
