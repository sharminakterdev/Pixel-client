"use client";

import Link from "next/link";
import Image from "next/image";

export interface ChatProduct {
  _id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  thumbnail: string;
  fileType?: string;
  averageRating?: number | null;
  reviewCount?: number;
  reason?: string | null;
}

const effectivePriceOf = (product: ChatProduct) =>
  product.discountPrice != null && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;

export default function ChatProductCard({ product }: { product: ChatProduct }) {
  const effectivePrice = effectivePriceOf(product);
  const isDiscounted = effectivePrice < product.price;
  const hasRating =
    product.reviewCount != null &&
    product.reviewCount > 0 &&
    product.averageRating != null;

  return (
    <Link
      href={`/products/${product._id}`}
      className="group block rounded-xl border bg-white p-3 transition hover:border-blue-300 hover:shadow-sm"
    >
      <div className="flex gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            unoptimized
            sizes="64px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600">
            {product.category}
          </span>
          <h4 className="mt-1 truncate text-sm font-semibold text-gray-900">
            {product.name}
          </h4>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <p className="text-sm font-bold text-gray-900">
              ৳{effectivePrice.toLocaleString("en-BD")}
            </p>
            {isDiscounted && (
              <p className="text-xs text-gray-400 line-through">
                ৳{product.price.toLocaleString("en-BD")}
              </p>
            )}
            {hasRating && (
              <span className="text-xs font-medium text-amber-700">
                ★ {product.averageRating!.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </div>

      {product.reason && (
        <p className="mt-2 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs leading-5 text-blue-700">
          <span className="font-semibold">Why it matches: </span>
          {product.reason}
        </p>
      )}

      <span className="mt-2 block text-right text-xs font-semibold text-blue-600 group-hover:underline">
        View Details →
      </span>
    </Link>
  );
}
