import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import { getServerSession } from "@/lib/server-session";
import ProductReviewForm from "@/app/component/product-review-form";
import PurchaseActions from "@/app/component/product-purchase-actions";

export const instant = false;

interface SellerProfile {
  _id?: string;
  name?: string;
  image?: string;
}

interface ProductReview {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  buyerProfile: SellerProfile | null;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number | null;
  effectivePrice?: number;
  category: string;
  thumbnail: string;
  previewImages?: string[];
  shortDescription?: string;
  fileType?: string;
  fileSize?: string;
  tags?: string[];
  updatedAt?: string;
  sellerProfile: SellerProfile | null;
  averageRating: number | null;
  reviewCount: number;
  reviews: ProductReview[];
}

async function getProduct(id: string): Promise<Product | null> {
  const response = await fetch(
    `${API_BASE_URL}/api/product-details/${encodeURIComponent(id)}`,
    { cache: "no-store" }
  );

  if (response.status === 400 || response.status === 404) {
    return null;
  }

  const result: {
    success: boolean;
    message?: string;
    data?: Product;
  } = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch product details.");
  }

  return result.data || null;
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Check authentication - redirect to login if not authenticated
  const session = await getServerSession();
  if (!session) {
    const callbackURL = `/products/${id}`;
    redirect(`/login?callbackURL=${encodeURIComponent(callbackURL)}`);
  }

  let product: Product | null = null;
  let errorMessage = "";

  try {
    product = await getProduct(id);
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Unable to load product details. Please try again later.";
  }

  if (errorMessage) {
    return (
      <main className="min-h-[60vh] bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <h1 className="text-xl font-semibold text-gray-900">
            Product details are unavailable
          </h1>
          <p className="mt-2 text-sm text-gray-600">{errorMessage}</p>
          <Link
            href="/explore-products"
            className="mt-5 inline-flex rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Back to Explore Products
          </Link>
        </div>
      </main>
    );
  }

  if (!product) {
    notFound();
  }

  const hasReviews = product.reviewCount > 0 && product.averageRating !== null;
  const finalPrice = product.effectivePrice ?? product.discountPrice ?? product.price;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/explore-products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-orange-600"
        >
          <span aria-hidden="true">←</span>
          Back to Explore Products
        </Link>

        <section className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-[280px] bg-gray-100 sm:min-h-[420px]">
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <span className="w-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              {product.category}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
              {product.name}
            </h1>

            {product.shortDescription && (
              <p className="mt-4 text-lg leading-7 text-gray-700">
                {product.shortDescription}
              </p>
            )}
            <p className="mt-3 whitespace-pre-line leading-7 text-gray-600">
              {product.description}
            </p>

            <div className="mt-5 text-sm">
              {hasReviews ? (
                <span className="font-medium text-amber-700">
                  ★ {product.averageRating?.toFixed(1)}{" "}
                  <span className="font-normal text-gray-500">
                    ({product.reviewCount}{" "}
                    {product.reviewCount === 1 ? "review" : "reviews"})
                  </span>
                </span>
              ) : (
                <span className="text-gray-500">No reviews yet</span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <p className="text-3xl font-bold text-gray-900">
                ৳{finalPrice.toLocaleString("en-BD")}
              </p>
              {finalPrice < product.price && (
                <p className="text-lg text-gray-400 line-through">
                  ৳{product.price.toLocaleString("en-BD")}
                </p>
              )}
            </div>

            {(product.fileType || product.fileSize || product.updatedAt) && (
              <dl className="mt-5 grid gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm sm:grid-cols-3">
                {product.fileType && (
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      File type
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-900">
                      {product.fileType}
                    </dd>
                  </div>
                )}
                {product.fileSize && (
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      File size
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-900">
                      {product.fileSize}
                    </dd>
                  </div>
                )}
                {product.updatedAt && (
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      Last updated
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-900">
                      {new Date(product.updatedAt).toLocaleDateString("en-GB", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </dd>
                  </div>
                )}
              </dl>
            )}

            {product.tags && product.tags.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Tags
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/explore-products?search=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-orange-300 hover:text-orange-600"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Seller
              </p>
              <div className="mt-2 flex items-center gap-3">
                {product.sellerProfile?.image ? (
                  <Image
                    src={product.sellerProfile.image}
                    alt=""
                    width={40}
                    height={40}
                    unoptimized
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
                    {product.sellerProfile?.name?.charAt(0).toUpperCase() || "S"}
                  </div>
                )}
                {product.sellerProfile?._id ? (
                  <Link
                    href={`/sellers/${product.sellerProfile._id}`}
                    className="font-semibold text-orange-700 transition hover:text-orange-800 hover:underline"
                  >
                    {product.sellerProfile.name || "View seller profile"}
                  </Link>
                ) : (
                  <p className="font-semibold text-gray-900">
                    {product.sellerProfile?.name || "Seller details unavailable"}
                  </p>
                )}
              </div>
            </div>

            <PurchaseActions productId={product._id} />
          </div>
        </section>

        {product.previewImages && product.previewImages.length > 0 && (
          <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-gray-900">Product previews</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.previewImages.map((image, index) => (
                <div key={`${image}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
                  <Image src={image} alt={`${product.name} preview ${index + 1}`} fill unoptimized className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Reviews</h2>
              <p className="mt-1 text-sm text-gray-500">
                {hasReviews
                  ? `Based on ${product.reviewCount} ${
                      product.reviewCount === 1 ? "review" : "reviews"
                    }`
                  : "No customer reviews for this product yet."}
              </p>
            </div>
            {hasReviews && (
              <p className="font-semibold text-amber-700">
                ★ {product.averageRating?.toFixed(1)} / 5
              </p>
            )}
          </div>

          {product.reviews.length > 0 && (
            <div className="mt-6 divide-y divide-gray-100">
              {product.reviews.map((review) => (
                <article key={review._id} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-gray-900">
                      {review.buyerProfile?.name || "Buyer"}
                    </p>
                    <time
                      dateTime={review.createdAt}
                      className="text-xs text-gray-500"
                    >
                      {new Date(review.createdAt).toLocaleDateString("en-BD", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <p className="mt-1 text-sm text-amber-700">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
        <ProductReviewForm productId={product._id} />
      </div>
    </main>
  );
}
