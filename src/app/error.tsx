"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("PixelMart route error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-[0_24px_70px_-40px_rgba(15,23,42,0.4)] sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-700">
          !
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
          Something went wrong
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
          This page could not be loaded
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Please try again. If the problem continues, return to the marketplace
          and try again later.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={retry}
            className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-700"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
