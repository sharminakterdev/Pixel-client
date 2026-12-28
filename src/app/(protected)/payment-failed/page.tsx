import Link from "next/link";

export default function PaymentFailedPage() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center px-4 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-widest text-red-700">
          Payment failed
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">
          We couldn&apos;t complete your payment
        </h1>
        <p className="mt-4 text-gray-600">
          Your order was not marked as paid. You can return to the products and
          try checkout again.
        </p>
        <Link
          href="/explore-products"
          className="mt-7 inline-flex rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Return to products
        </Link>
      </section>
    </main>
  );
}
