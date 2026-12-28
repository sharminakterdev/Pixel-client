import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <section className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">
          Page not found
        </h1>
        <p className="mt-3 text-gray-600">
          This page may have moved, or the address may be incorrect.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Return home
        </Link>
      </section>
    </main>
  );
}
