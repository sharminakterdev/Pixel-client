"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { API_BASE_URL } from "@/lib/api";

interface RecommendedProduct {
  _id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  thumbnail: string;
}

export default function AiRecommendations() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<RecommendedProduct[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setProducts([]);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/product-discovery/recommendations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to get recommendations.");
      }

      setProducts(result.data || []);
      if (!result.data?.length) setError("No matching products found. Try another request.");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Recommendations are temporarily unavailable."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Smart discovery
          </p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Find the right digital asset with AI
          </h2>
          <p className="mt-3 text-gray-600">
            Describe what you are creating and get recommendations from approved PixelMart products.
          </p>
          <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              maxLength={500}
              required
              aria-label="Describe the product you need"
              placeholder="I need a clean portfolio template for a photographer"
              className="min-w-0 flex-1 rounded-xl border bg-white px-4 py-3"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Finding matches..." : "Get recommendations"}
            </button>
          </form>
          {loading && <p role="status" className="mt-4 text-sm text-gray-600">Searching approved products with AI…</p>}
          {error && <p role="status" className="mt-4 text-sm text-amber-700">{error}</p>}
        </div>

        {products.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product._id}`}
                className="overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 bg-gray-100">
                  <Image
                    src={product.thumbnail}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm text-blue-600">{product.category}</p>
                  <h3 className="mt-1 font-semibold text-gray-900">{product.name}</h3>
                  <p className="mt-3 font-bold text-gray-900">
                    ৳{(product.discountPrice ?? product.price).toLocaleString("en-BD")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
