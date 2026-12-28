import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import CheckoutButton from "@/app/component/checkout/checkout-button";
import { getServerSession } from "@/lib/server-session";

export const instant = false;

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number | null;
  effectivePrice?: number;
  category: string;
  thumbnail: string;
}

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ productId?: string }>;
}) {
  const { productId } = await searchParams;
  if (!productId) notFound();

  const session = await getServerSession();
  if (!session) {
    const returnTo = `/checkout?productId=${encodeURIComponent(productId)}`;
    redirect(`/login?callbackURL=${encodeURIComponent(returnTo)}`);
  }
  if (session.user.role !== "buyer") redirect("/unauthorized");

  const response = await fetch(
    `${API_BASE_URL}/api/product-details/${encodeURIComponent(productId)}`,
    { cache: "no-store" }
  );

  if (response.status === 400 || response.status === 404) notFound();

  const result: { success: boolean; message?: string; data?: Product } =
    await response.json();
  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || "Unable to load this product for checkout.");
  }

  const product = result.data;
  const finalPrice = product.effectivePrice ?? product.discountPrice ?? product.price;
  const applicableDiscount = Math.max(0, product.price - finalPrice);

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-12">
      <section className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <Link
          href={`/products/${encodeURIComponent(product._id)}`}
          className="text-sm font-medium text-orange-700 hover:underline"
        >
          ← Back to product
        </Link>
        <h1 className="mt-5 text-3xl font-bold text-gray-900">Checkout</h1>
        <p className="mt-2 text-gray-600">
          Review your purchase before continuing to secure payment.
        </p>

        <div className="mt-7 flex flex-col gap-5 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center">
          <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:w-36">
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
              sizes="144px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
              {product.category}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-gray-900">
              {product.name}
            </h2>
            <p className="mt-1 line-clamp-2 text-sm text-gray-600">
              {product.description}
            </p>
          </div>
          <p className="text-xl font-bold text-gray-900">
            ৳{finalPrice.toLocaleString("en-BD")}
          </p>
        </div>

        <div className="mt-6 space-y-3 border-t border-gray-200 pt-5 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>৳{product.price.toLocaleString("en-BD")}</span>
          </div>
          {applicableDiscount > 0 && (
            <div className="flex justify-between font-medium text-emerald-700">
              <span>Discount</span>
              <span>− ৳{applicableDiscount.toLocaleString("en-BD")}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
            <span>Final amount</span>
            <span>৳{finalPrice.toLocaleString("en-BD")}</span>
          </div>
        </div>

        <CheckoutButton productId={product._id} />
        <p className="mt-3 text-center text-xs text-gray-500">
          Payment is processed by Stripe. PixelMart never receives your card
          details.
        </p>
      </section>
    </main>
  );
}
