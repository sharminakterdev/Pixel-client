import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white px-4 py-16 sm:px-6">
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          About PixelMart
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
          A marketplace for digital creativity
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          PixelMart brings buyers and independent creators together to discover
          and share useful digital products. Browse approved products, learn
          about their creators, and manage purchases from your account.
        </p>
        <p className="mt-4 leading-7 text-gray-600">
          Creators can apply to become sellers. Applications are reviewed before
          sellers can publish products, helping keep the marketplace useful and
          trustworthy.
        </p>
        <Link
          href="/explore-products"
          className="mt-8 inline-flex rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Explore products
        </Link>
      </article>
    </main>
  );
}
