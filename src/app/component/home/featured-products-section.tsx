
const FeaturedProducts = () => {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Our Collection
          </span>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Featured Products
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Discover our handpicked digital products from talented creators.
          </p>
        </div>

        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-500">
            Featured products will appear here.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
