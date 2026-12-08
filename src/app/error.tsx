"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page py-24">
      <h1 className="font-display text-5xl font-extrabold tracking-tighter md:text-7xl">Something went wrong.</h1>
      <p className="mt-4 max-w-md text-steel">An unexpected error stopped this page from loading. Try again.</p>
      <button type="button" onClick={reset} className="btn btn-ink mt-8 px-7 py-4 text-base">
        Try again
      </button>
    </div>
  );
}
