import Link from "next/link";
import Image from "next/image";
import { API_BASE_URL } from "@/lib/api";
import Reveal from "../shared/reveal";

interface Seller {
  name: string;
}

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  effectivePrice?: number;
  thumbnail: string;
  sellerProfile: Seller | null;
  averageRating: number | null;
  reviewCount: number;
  totalSales?: number;
}

interface DiscoveryResponse {
  success: boolean;
  message?: string;
  data: Product[];
}

async function getProducts(sort: "popular" | "newest"): Promise<Product[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/product-discovery?sort=${sort}&limit=6`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to load products.");
  }

  const result: DiscoveryResponse = await response.json();
  if (!result.success) {
    throw new Error(result.message || "Failed to load products.");
  }

  return result.data;
}

interface ProductCollectionSectionProps {
  sort: "popular" | "newest";
  eyebrow: string;
  heading: string;
  description: string;
  accent: string;
}

const ProductCollectionSection = async ({
  sort,
  eyebrow,
  heading,
  description,
  accent,
}: ProductCollectionSectionProps) => {
  let products: Product[] = [];
  let loadError = "";

  try {
    products = await getProducts(sort);
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Unable to load products.";
  }

  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 text-center">
          <span
            className={`text-sm font-semibold uppercase tracking-wider ${accent}`}
          >
            {eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            {description}
          </p>
        </Reveal>

        {loadError ? (
          <div className="rounded-xl bg-red-50 p-10 text-center">
            <p className="text-red-600">{loadError}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
            <h3 className="text-xl font-bold text-gray-800">
              Nothing here just yet
            </h3>
            <p className="mt-2 text-gray-500">
              New digital products are added every day.
            </p>
            <Link
              href="/explore-products"
              className="mt-6 inline-block rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product._id} delay={index * 0.06}>
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative h-56 bg-gray-100">
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    {sort === "popular" && typeof product.totalSales === "number" && product.totalSales > 0 && (
                      <span className="absolute left-3 top-3 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                        {product.totalSales.toLocaleString()} sold
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm text-orange-600">
                      {product.category}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-gray-900">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      By {product.sellerProfile?.name || "PixelMart creator"}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-bold text-gray-900">
                          ৳
                          {(
                            product.effectivePrice ??
                            product.discountPrice ??
                            product.price
                          ).toLocaleString("en-BD")}
                        </span>
                        {(product.effectivePrice ??
                          product.discountPrice ??
                          product.price) < product.price && (
                          <span className="text-sm text-gray-400 line-through">
                            ৳{product.price.toLocaleString("en-BD")}
                          </span>
                        )}
                      </div>

                      <span className="text-sm text-yellow-600">
                        {product.reviewCount > 0 &&
                        product.averageRating !== null
                          ? `★ ${product.averageRating.toFixed(1)}`
                          : "No reviews yet"}
                      </span>
                    </div>

                    <Link
                      href={`/products/${product._id}`}
                      className="mt-5 block rounded-lg bg-orange-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-orange-700"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductCollectionSection;
