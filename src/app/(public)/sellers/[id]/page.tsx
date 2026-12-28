import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";

export const instant = false;

interface Seller {
  _id: string;
  name: string;
  image?: string;
  bio?: string;
}

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  thumbnail: string;
  totalSales: number;
}

interface SellerProfileResponse {
  success: boolean;
  message?: string;
  data?: { seller: Seller; products: Product[] };
}

async function getSellerProfile(id: string) {
  const response = await fetch(
    `${API_BASE_URL}/api/sellers/${encodeURIComponent(id)}`,
    { cache: "no-store" }
  );
  if (response.status === 400 || response.status === 404) return null;

  const result: SellerProfileResponse = await response.json();
  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || "Unable to load this seller profile.");
  }

  return result.data;
}

export default async function PublicSellerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = await getSellerProfile(id);
  if (!profile) notFound();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/explore-products"
          className="text-sm font-medium text-slate-600 transition hover:text-orange-700"
        >
          ← Explore products
        </Link>

        <section className="mt-6 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          {profile.seller.image ? (
            <Image
              src={profile.seller.image}
              alt=""
              width={88}
              height={88}
              unoptimized
              className="h-22 w-22 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-orange-100 text-3xl font-bold text-orange-700">
              {profile.seller.name.slice(0, 1).toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
              PixelMart creator
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
              {profile.seller.name}
            </h1>
            {profile.seller.bio && (
              <p className="mt-3 max-w-3xl whitespace-pre-line leading-7 text-slate-600">
                {profile.seller.bio}
              </p>
            )}
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Published products
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {profile.products.length} approved{" "}
                {profile.products.length === 1 ? "product" : "products"}
              </p>
            </div>
          </div>

          {profile.products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
              This seller has no published products yet.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {profile.products.map((product) => {
                const price = product.discountPrice ?? product.price;
                return (
                  <Link
                    key={product._id}
                    href={`/products/${product._id}`}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] bg-slate-100">
                      <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
                        {product.category}
                      </p>
                      <h3 className="mt-2 line-clamp-2 font-semibold text-slate-900">
                        {product.name}
                      </h3>
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <span className="font-bold text-slate-900">
                          ৳{price.toLocaleString("en-BD")}
                        </span>
                        <span className="text-xs text-slate-500">
                          {product.totalSales.toLocaleString()} sold
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
