import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4 py-12">
      <section className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
          403
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">
          You don&apos;t have access to this page
        </h1>
        <p className="mt-3 text-gray-600">
          Sign in with an account that has the required access, or return to
          browsing products.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            My dashboard
          </Link>
          <Link
            href="/explore-products"
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Explore products
          </Link>
        </div>
      </section>
    </main>
  );
}
