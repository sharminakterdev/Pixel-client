
"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useRef, useState } from "react";
import { API_BASE_URL } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

interface RecommendedProduct {
  _id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  thumbnail: string;
  averageRating?: number | null;
  reviewCount?: number;
  reason?: string | null;
}

type Status = "idle" | "loading" | "success" | "empty" | "error";

const EXAMPLE_PROMPTS = [
  "I need a modern portfolio template.",
  "Recommend a professional ecommerce UI kit.",
  "I need social media design templates.",
  "Find a dashboard template built for SaaS applications.",
];

const effectivePriceOf = (product: RecommendedProduct) =>
  product.discountPrice != null && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;

export default function AiProductRecommendations() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<RecommendedProduct[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState("");
  const inFlightRef = useRef(false);

  const runRecommendation = async (prompt: string) => {
    // Prevent duplicate submissions while a request is running.
    if (inFlightRef.current) return;

    const trimmed = prompt.trim();
    if (!trimmed) {
      setFieldError("Describe what you are looking for before searching.");
      return;
    }

    inFlightRef.current = true;
    setFieldError("");
    setError("");
    setProducts([]);
    setStatus("loading");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/product-discovery/recommendations`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: trimmed }),
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "Unable to get recommendations. Please try again."
        );
      }

      const data: RecommendedProduct[] = Array.isArray(result?.data)
        ? result.data
        : [];

      if (data.length > 0) {
        setProducts(data);
        setStatus("success");
      } else {
        setStatus("empty");
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Recommendations are temporarily unavailable."
      );
      setStatus("error");
    } finally {
      inFlightRef.current = false;
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;
    void runRecommendation(query);
  };

  const isLoading = status === "loading";

  return (
    <section
      aria-labelledby="ai-recommendation-heading"
      className="mb-10 rounded-2xl border bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 md:p-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          AI-powered discovery
        </p>
        <h2
          id="ai-recommendation-heading"
          className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl"
        >
          Find Your Perfect Digital Product with AI
        </h2>
        <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
          Describe what you want to build in your own words. PixelMart&apos;s AI
          searches our approved catalogue and surfaces the products that match
          your idea — no filters needed.
        </p>

        <form onSubmit={submit} className="mt-6 text-left" noValidate>
          <label htmlFor="ai-recommendation-prompt" className="sr-only">
            Describe the digital product you need
          </label>
          <textarea
            id="ai-recommendation-prompt"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (fieldError) setFieldError("");
            }}
            rows={3}
            maxLength={500}
            placeholder="Example: I need a modern portfolio template for a photographer..."
            className="min-h-28 w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:text-base"
            aria-invalid={Boolean(fieldError) || undefined}
            aria-describedby={fieldError ? "ai-prompt-error" : undefined}
          />

          {fieldError && (
            <p
              id="ai-prompt-error"
              role="alert"
              className="mt-2 text-sm font-medium text-red-600"
            >
              {fieldError}
            </p>
          )}

          <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-500">
              Example prompts — click one to fill the box:
            </p>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <span
                    aria-hidden="true"
                    className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                  Finding Products...
                </>
              ) : (
                "Find Products"
              )}
            </button>
          </div>

          <ul className="mt-3 flex flex-wrap gap-2">
            {EXAMPLE_PROMPTS.map((example) => (
              <li key={example}>
                <button
                  type="button"
                  onClick={() => {
                    setQuery(example);
                    setFieldError("");
                  }}
                  className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:border-blue-400 hover:bg-blue-50 sm:text-sm"
                >
                  {example}
                </button>
              </li>
            ))}
          </ul>
        </form>
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="mt-10">
          <h3 className="mb-4 text-lg font-bold text-gray-900">
            AI Recommended Products
          </h3>
          <p
            role="status"
            aria-live="polite"
            className="mb-4 text-sm text-gray-600"
          >
            Searching approved products with AI…
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border bg-white p-0"
                aria-hidden="true"
              >
                <Skeleton className="h-52 w-full rounded-none" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-6 w-28" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error state */}
      {status === "error" && (
        <div
          role="alert"
          className="mx-auto mt-10 max-w-2xl rounded-xl border border-red-200 bg-red-50 px-5 py-6 text-center"
        >
          <p className="font-semibold text-red-700">
            We couldn&apos;t fetch recommendations
          </p>
          <p className="mt-2 text-sm text-red-600">{error}</p>
          <button
            type="button"
            onClick={() => void runRecommendation(query)}
            className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty state */}
      {status === "empty" && (
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <div
            className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl"
            aria-hidden="true"
          >
            ⌕
          </div>
          <h3 className="mt-5 text-xl font-semibold text-slate-900">
            No matching products found.
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Try a different prompt — mention a category, a use case, or a file
            type (for example &quot;ecommerce UI kit&quot; or &quot;Figma
            template&quot;) to widen the search.
          </p>
        </div>
      )}

      {/* Results */}
      {status === "success" && products.length > 0 && (
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold text-gray-900">
              AI Recommended Products
            </h3>
            <p className="text-sm text-gray-500">
              {products.length}{" "}
              {products.length === 1 ? "match" : "matches"} for your request
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const effectivePrice = effectivePriceOf(product);
              const isDiscounted = effectivePrice < product.price;
              const hasRating =
                product.reviewCount != null &&
                product.reviewCount > 0 &&
                product.averageRating != null;

              return (
                <Link
                  key={product._id}
                  href={`/products/${product._id}`}
                  className="group"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative h-52 overflow-hidden bg-gray-100">
                      <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition group-hover:scale-105"
                      />
                      {isDiscounted && (
                        <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow">
                          Sale
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col space-y-3 p-5">
                      <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                        {product.category}
                      </span>

                      <h4 className="line-clamp-1 text-lg font-bold text-gray-900">
                        {product.name}
                      </h4>

                      {product.reason && (
                        <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs leading-5 text-blue-700">
                          <span className="font-semibold">Why it matches: </span>
                          {product.reason}
                        </p>
                      )}

                      <div className="flex min-h-5 items-center text-sm">
                        {hasRating ? (
                          <span className="font-medium text-amber-700">
                            ★ {product.averageRating!.toFixed(1)}{" "}
                            <span className="font-normal text-gray-500">
                              ({product.reviewCount})
                            </span>
                          </span>
                        ) : (
                          <span className="text-gray-500">No reviews yet</span>
                        )}
                      </div>

                      <div className="mt-auto flex items-baseline justify-between gap-2 border-t pt-4">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <p className="text-xl font-bold">
                            ৳{effectivePrice.toLocaleString("en-BD")}
                          </p>
                          {isDiscounted && (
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
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
