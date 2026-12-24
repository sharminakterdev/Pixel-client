
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Product {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
}

interface Pagination {
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export default function ExploreProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          search,
          category,
          sort,
          page: String(page),
          limit: "8",
        });

        const res = await fetch(
          `http://localhost:5000/api/product-discovery?${params}`,
          { signal: controller.signal, cache: "no-store" }
        );

        const result = await res.json();

        setProducts(result.data || []);
        setPagination(result.pagination);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [search, category, sort, page]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase text-blue-600">
            Discover Digital Products
          </p>
          <h1 className="text-3xl font-bold text-gray-900">
            Explore Products
          </h1>
          <p className="mt-3 text-gray-600">
            Discover high-quality digital products, templates and UI kits.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 grid gap-4 rounded-xl border bg-white p-5 md:grid-cols-3">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search products..."
            className="rounded-lg border px-4 py-3"
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border bg-white px-4 py-3"
          >
            <option value="">All Categories</option>
            <option value="UI Kits">UI Kits</option>
            <option value="Templates">Templates</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border bg-white px-4 py-3"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <div className="mb-6 flex justify-between">
          <h2 className="font-semibold text-gray-800">All Products</h2>
          <p className="text-sm text-gray-500">
            {pagination?.totalProducts || 0} Products Found
          </p>
        </div>

        {loading ? (
          <p className="py-20 text-center text-gray-600">
            Loading products...
          </p>
        ) : products.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <Link
                  key={product._id}
                  href={`/explore-products/${product._id}`}
                  className="group"
                >
                  <article className="h-full overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="h-52 overflow-hidden bg-gray-100">
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                    </div>

                    <div className="space-y-3 p-5">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                        {product.category}
                      </span>

                      <h3 className="line-clamp-1 text-lg font-bold text-gray-900">
                        {product.name}
                      </h3>

                      <p className="line-clamp-2 min-h-12 text-sm text-gray-600">
                        {product.description}
                      </p>

                      <div className="flex justify-between border-t pt-4">
                        <p className="text-xl font-bold">
                          ৳{product.price.toLocaleString("en-BD")}
                        </p>
                        <span className="text-sm font-semibold text-blue-600">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-5">
                <button
                  type="button"
                  disabled={!pagination.hasPreviousPage}
                  onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
                  className="rounded-lg border bg-white px-5 py-2 disabled:opacity-40"
                >
                  Previous
                </button>

                <span>
                  {pagination.currentPage} / {pagination.totalPages}
                </span>

                <button
                  type="button"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((currentPage) => Math.min(pagination.totalPages, currentPage + 1))}
                  className="rounded-lg border bg-white px-5 py-2 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-xl border border-dashed bg-white py-20 text-center">
            <h3 className="text-xl font-semibold">No Products Found</h3>
            <p className="mt-2 text-gray-500">
              Try changing your search or category filter.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}

