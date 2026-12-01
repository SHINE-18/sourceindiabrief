"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0B1220] text-[#E6EDF5] font-sans flex items-center justify-center p-6">
        <div className="max-w-lg rounded-[4px] border border-[rgba(120,160,220,0.3)] bg-[#111A2E] p-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#FF6B1A]">
            ERR-500 · SYSTEM FAULT
          </p>
          <h1 className="text-2xl font-bold">Application Error</h1>
          <p className="text-sm text-[#9FB3C8]">
            Please reload the page or return to the SourceInIndia home page.
          </p>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="rounded-[4px] bg-[#FF6B1A] px-4 py-2 text-sm font-semibold text-[#0B1220] cursor-pointer"
            >
              Try Again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="rounded-[4px] border border-[#4FC3F7] px-4 py-2 text-sm font-semibold text-[#4FC3F7]"
            >
              Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}

