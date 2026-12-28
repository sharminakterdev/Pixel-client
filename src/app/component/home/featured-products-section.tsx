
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
}

interface FeaturedProductsResponse {
  success: boolean;
  message: string;
  data: Product[];
}

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/products/featured`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch featured products");
    }

    const result: FeaturedProductsResponse = await response.json();

    if (!result.success) {
      throw new Error(result.message);
    }

    return result.data;
  } catch (error) {
    console.error("Featured products error:", error);
    throw error;
  }
}

const FeaturedProducts = async () => {
  let products: Product[] = [];
  let hasError = false;

  try {
    products = await getFeaturedProducts();
  } catch {
    hasError = true;
  }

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
        {hasError ? (
          <div className="rounded-xl bg-red-50 p-10 text-center">
            <p className="text-red-600">
              Unable to load products. Please try again later.
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center">
            <div className="text-5xl">📦</div>

            <h3 className="mt-4 text-xl font-bold text-gray-800">
              No Featured Products Yet
            </h3>

            <p className="mt-2 text-gray-500">
              Our creators are preparing amazing digital products.
              Check back soon!
            </p>

            <Link
              href="/explore-products"
              className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((product, index) => (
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
                </div>

                <div className="p-5">
                  <p className="text-sm text-blue-600">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    By {product.sellerProfile?.name || "Seller details unavailable"}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-bold text-gray-900">
                        ৳{(product.effectivePrice ?? product.discountPrice ?? product.price).toLocaleString("en-BD")}
                      </span>
                      {(product.effectivePrice ?? product.discountPrice ?? product.price) < product.price && (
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

export default FeaturedProducts;

