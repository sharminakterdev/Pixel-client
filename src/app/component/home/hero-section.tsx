
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gray-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

        {/* Hero Content */}
        <div>
          <span className="mb-6 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Discover Digital Creativity
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Everything You Need
            <span className="block text-blue-600">
              To Create More.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Discover premium digital products, creative templates,
            illustrations, UI kits and resources from talented creators.
          </p>

          {/* Search Form */}
          <form action="/explore-products" method="GET" className="mt-8 flex max-w-lg flex-col gap-3 rounded-xl bg-white p-2 shadow-lg sm:flex-row">
            <input
              type="search"
              name="search"
              placeholder="Search templates, icons, fonts..."
              className="min-w-0 flex-1 rounded-lg px-4 py-3 text-gray-700 outline-none"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Search
            </button>
          </form>

          {/* CTA */}
          <Link
            href="/explore-products"
            className="mt-6 inline-flex rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-800 transition hover:border-blue-600 hover:text-blue-600"
          >
            Explore Products →
          </Link>
        </div>

        {/* Hero Visual */}
        <div className="relative flex items-center justify-center">
          <div className="grid w-full max-w-md grid-cols-2 gap-4">

            <div className="flex min-h-44 items-center justify-center rounded-3xl bg-blue-100 p-6 text-center">
              <div>
                <span className="text-5xl">🎨</span>
                <p className="mt-3 font-bold text-gray-800">Graphics</p>
              </div>
            </div>

            <div className="mt-8 flex min-h-44 items-center justify-center rounded-3xl bg-orange-100 p-6 text-center">
              <div>
                <span className="text-5xl">🖥️</span>
                <p className="mt-3 font-bold text-gray-800">UI Kits</p>
              </div>
            </div>

            <div className="flex min-h-44 items-center justify-center rounded-3xl bg-purple-100 p-6 text-center">
              <div>
                <span className="text-5xl">🔤</span>
                <p className="mt-3 font-bold text-gray-800">Fonts</p>
              </div>
            </div>

            <div className="mt-8 flex min-h-44 items-center justify-center rounded-3xl bg-green-100 p-6 text-center">
              <div>
                <span className="text-5xl">✨</span>
                <p className="mt-3 font-bold text-gray-800">Templates</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;