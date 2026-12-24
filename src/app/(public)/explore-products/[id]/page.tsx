
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
  totalSales: number;
  seller: string;
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(
      `http://localhost:5000/api/product-details/${id}`,
      {
        cache: "no-store",
      }
    );

    if (response.status === 404 || response.status === 400) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }

    const result = await response.json();

    return result.data;
  } catch (error) {
    console.error("Product details error:", error);
    throw error;
  }
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/explore-products"
          className="mb-8 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Explore Products
        </Link>

        <div className="grid gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-3 w-fit rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-600">
              {product.category}
            </span>

            <h1 className="mb-4 text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <p className="mb-6 leading-7 text-gray-600">
              {product.description}
            </p>

            <div className="mb-6 flex gap-6 text-sm text-gray-500">
              <span>⭐ {product.rating} Rating</span>
              <span>{product.totalSales} Sales</span>
            </div>

            <p className="mb-6 text-3xl font-bold text-gray-900">
              ৳{product.price.toLocaleString("en-BD")}
            </p>

            <button
              disabled
              className="w-full cursor-not-allowed rounded-lg bg-gray-400 px-6 py-3 font-semibold text-white"
            >
              Purchase (Coming Soon)
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Purchase functionality will be connected later.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
