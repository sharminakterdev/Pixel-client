
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import ProductSearch from "../../component/shared/product-search";
import AiProductRecommendations from "../../component/explore/ai-product-recommendations";

interface Product {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  effectivePrice?: number;
  thumbnail: string;
  sellerProfile: {
    name?: string;
    image?: string;
  } | null;
  averageRating: number | null;
  reviewCount: number;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

interface DiscoveryResponse {
  success: boolean;
  message?: string;
  data: Product[];
  pagination: Pagination;
}

export default function ExploreProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryError, setCategoryError] = useState("");
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "newest";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const filters = {
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    minRating: searchParams.get("minRating") || "",
    fileType: searchParams.get("fileType") || "",
  };
  const preservedSearchParams: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    if (key !== "search" && key !== "page") preservedSearchParams[key] = value;
  });
  const minPriceInvalid =
    filters.minPrice !== "" &&
    filters.maxPrice !== "" &&
    Number(filters.minPrice) > Number(filters.maxPrice);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCategories() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/product-discovery/categories`,
          { signal: controller.signal, cache: "no-store" }
        );
        const result = await response.json();
        if (!response.ok || !result.success || !Array.isArray(result.data)) {
          throw new Error(result.message || "Failed to load product categories.");
        }
        setCategories(result.data);
        setCategoryError("");
      } catch (categoryRequestError) {
        if (!controller.signal.aborted) {
          setCategoryError(
            categoryRequestError instanceof Error
              ? categoryRequestError.message
              : "Unable to load product categories."
          );
        }
      }
    }

    fetchCategories();
    return () => controller.abort();
  }, []);

  const updateQuery = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    const query = params.toString();
    router.replace(query ? `/explore-products?${query}` : "/explore-products", {
      scroll: false,
    });
  };

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams(searchParams.toString());
        if (!params.get("sort")) params.set("sort", "newest");
        params.set("page", String(page));
        params.set("limit", "8");
        ["minPrice", "maxPrice", "minRating", "fileType"].forEach((key) => {
          if (!params.get(key)?.trim()) params.delete(key);
        });

        const res = await fetch(
          `${API_BASE_URL}/api/product-discovery?${params}`,
          { signal: controller.signal, cache: "no-store" }
        );

        const result: DiscoveryResponse & { message?: string } =
          await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to load products.");
        }

        if (!Array.isArray(result.data) || !result.pagination) {
          throw new Error("The product service returned an invalid response.");
        }

        setProducts(result.data);
        setPagination(result.pagination);
      } catch (error) {
        if (!controller.signal.aborted) {
          setProducts([]);
          setPagination(null);
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load products. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [searchParams, page]);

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

        {/* AI Recommendation */}
        <AiProductRecommendations />

        {/* Search and Filters */}
        <div className="mb-8 grid gap-4 rounded-xl border bg-white p-5 md:grid-cols-3">
          <div className="md:col-span-3">
            <ProductSearch
              defaultValue={search}
              hiddenFields={preservedSearchParams}
              placeholder="Search products, creators, software, or asset types"
            />
          </div>

          <select
            value={category}
            onChange={(e) => {
              updateQuery("category", e.target.value);
            }}
            className="rounded-lg border bg-white px-4 py-3"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => {
              updateQuery("sort", e.target.value);
            }}
            className="rounded-lg border bg-white px-4 py-3"
          >
            <option value="newest">Recently Added</option>
            <option value="oldest">Oldest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="popular">Best Selling</option>
            <option value="rating">Highest Rated</option>
          </select>

          <div className="grid gap-3 sm:grid-cols-2 md:col-span-3 lg:grid-cols-4">
            <label className="text-xs font-medium text-gray-600">
              Minimum price
              <input
                type="number"
                min="0"
                aria-label="Minimum price"
                placeholder="No minimum"
                value={filters.minPrice}
                className="mt-1 w-full rounded-lg border px-4 py-3 text-sm"
                onChange={(event) => {
                  updateQuery("minPrice", event.target.value);
                }}
              />
            </label>
            <label className="text-xs font-medium text-gray-600">
              Maximum price
              <input
                type="number"
                min="0"
                aria-label="Maximum price"
                placeholder="No maximum"
                value={filters.maxPrice}
                className="mt-1 w-full rounded-lg border px-4 py-3 text-sm"
                onChange={(event) => {
                  updateQuery("maxPrice", event.target.value);
                }}
              />
            </label>
            <select
              aria-label="Minimum rating"
              value={filters.minRating}
              className="rounded-lg border bg-white px-4 py-3"
              onChange={(event) => {
                updateQuery("minRating", event.target.value);
              }}
            >
              <option value="">Any rating</option>
              <option value="5">5 stars</option>
              <option value="4">4+ stars</option>
              <option value="3">3+ stars</option>
              <option value="2">2+ stars</option>
              <option value="1">1+ stars</option>
            </select>
            <input
              aria-label="File type"
              placeholder="File type (e.g. ZIP)"
              value={filters.fileType}
              className="rounded-lg border px-4 py-3"
              onChange={(event) => {
                updateQuery("fileType", event.target.value);
              }}
            />
          </div>
        </div>

        {categoryError && (
          <p role="alert" className="mb-5 text-sm text-amber-700">
            {categoryError}
          </p>
        )}

        {minPriceInvalid && (
          <p role="alert" className="mb-5 text-sm text-red-700">
            Minimum price cannot be greater than maximum price.
          </p>
        )}

        <div className="mb-6 flex justify-between">
          <h2 className="font-semibold text-gray-800">
            {search ? `Results for “${search}”` : "All Products"}
          </h2>
          <p className="text-sm text-gray-500">
            {pagination?.total ?? pagination?.totalProducts ?? 0} Products
            Found
          </p>
        </div>

        {loading ? (
          <p role="status" className="py-20 text-center text-gray-600">
            Loading products...
          </p>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-5 py-8 text-center text-red-700"
          >
            <p className="font-semibold">Unable to load products</p>
            <p className="mt-2 text-sm">{error}</p>
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <Link
                  key={product._id}
                  href={`/products/${product._id}`}
                  className="group"
                >
                  <article className="h-full overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative h-52 overflow-hidden bg-gray-100">
                      <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition group-hover:scale-105"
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

                      <p className="truncate text-sm text-gray-500">
                        By {product.sellerProfile?.name || "Seller details unavailable"}
                      </p>

                      <div className="flex min-h-5 items-center justify-between text-sm">
                        {product.reviewCount > 0 &&
                        product.averageRating !== null ? (
                          <span className="font-medium text-amber-700">
                            ★ {product.averageRating.toFixed(1)}{" "}
                            <span className="font-normal text-gray-500">
                              ({product.reviewCount})
                            </span>
                          </span>
                        ) : (
                          <span className="text-gray-500">No reviews yet</span>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-2 border-t pt-4">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <p className="text-xl font-bold">
                            ৳{(product.effectivePrice ?? product.discountPrice ?? product.price).toLocaleString("en-BD")}
                          </p>
                          {(product.effectivePrice ?? product.discountPrice ?? product.price) < product.price && (
                            <p className="text-sm text-gray-400 line-through">
                              ৳{product.price.toLocaleString("en-BD")}
                            </p>
                          )}
                        </div>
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
            {pagination && (
              <div className="mt-10 flex items-center justify-center gap-5">
                <button
                  type="button"
                  disabled={!pagination.hasPreviousPage}
                  onClick={() => {
                    const nextPage = Math.max(1, pagination.currentPage - 1);
                    const params = new URLSearchParams(searchParams.toString());
                    params.set("page", String(nextPage));
                    router.replace(`/explore-products?${params.toString()}`, { scroll: false });
                  }}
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
                  onClick={() => {
                    const nextPage = Math.min(
                      pagination.totalPages,
                      pagination.currentPage + 1
                    );
                    const params = new URLSearchParams(searchParams.toString());
                    params.set("page", String(nextPage));
                    router.replace(`/explore-products?${params.toString()}`, { scroll: false });
                  }}
                  className="rounded-lg border bg-white px-5 py-2 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl" aria-hidden="true">
              ⌕
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-900">
              {search ? `No matches for “${search}”` : "No products found"}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              {search
                ? "Try a different product name, creator, software, or asset type."
                : "Try changing your search or category filters to find what you need."}
            </p>
            {search && (
              <Link
                href="/explore-products"
                className="mt-6 inline-flex rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Browse all products
              </Link>
            )}
          </div>
        )}

      </div>
    </main>
  );
}

