import Image from "next/image";
import Link from "next/link";
import { API_BASE_URL } from "@/lib/api";
import Reveal from "../shared/reveal";

interface Creator {
  name?: string;
  image?: string;
  bio?: string;
  productCount: number;
  totalSales: number;
}

interface Review {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  product: { _id: string; name: string };
  buyerProfile?: { name?: string; image?: string };
}

interface HighlightsResponse {
  success: boolean;
  message?: string;
  data: { creators: Creator[]; reviews: Review[] };
}

async function getHighlights() {
  const response = await fetch(
    `${API_BASE_URL}/api/product-discovery/home-highlights`,
    { cache: "no-store" }
  );
  const result: HighlightsResponse = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Unable to load marketplace highlights.");
  }
  return result.data;
}

export default async function CommunityHighlights() {
  let highlights: HighlightsResponse["data"] | null = null;
  let error = "";

  try {
    highlights = await getHighlights();
  } catch (requestError) {
    error =
      requestError instanceof Error
        ? requestError.message
        : "Unable to load marketplace highlights.";
  }

  return (
    <section className="bg-slate-50 px-6 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
        <div>
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Meet the makers
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Creators shaping the marketplace
            </h2>
            <p className="mt-3 max-w-xl text-slate-600">
              Explore work from the independent creators behind PixelMart’s
              most-loved digital products.
            </p>
          </div>

          {error ? (
            <p role="alert" className="rounded-xl bg-white p-5 text-sm text-red-700">
              {error}
            </p>
          ) : highlights?.creators.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.creators.map((creator, index) => (
                <article
                  key={`${creator.name}-${index}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    {creator.image ? (
                      <Image
                        src={creator.image}
                        alt=""
                        width={48}
                        height={48}
                        unoptimized
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                        {(creator.name || "C").slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-900">
                        {creator.name || "PixelMart creator"}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {creator.productCount} approved{" "}
                        {creator.productCount === 1 ? "product" : "products"}
                      </p>
                    </div>
                  </div>
                  {creator.bio && (
                    <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
                      {creator.bio}
                    </p>
                  )}
                  <p className="mt-4 text-xs font-medium text-orange-700">
                    {creator.totalSales.toLocaleString()} sales
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-semibold text-slate-800">Creators are joining</p>
              <p className="mt-2 text-sm text-slate-500">
                Approved creator profiles will appear here.
              </p>
              <Link
                href="/become-seller"
                className="mt-4 inline-flex rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
              >
                Become a seller
              </Link>
            </div>
          )}
        </div>
        </Reveal>

        <Reveal delay={0.1}>
        <div>
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Community love
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              What buyers are saying
            </h2>
            <p className="mt-3 text-slate-600">
              Recent reviews from customers who purchased from the marketplace.
            </p>
          </div>

          {error ? (
            <p role="alert" className="rounded-xl bg-white p-5 text-sm text-red-700">
              {error}
            </p>
          ) : highlights?.reviews.length ? (
            <div className="space-y-4">
              {highlights.reviews.map((review) => (
                <article
                  key={review._id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p
                      className="text-amber-500"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {"★".repeat(review.rating)}
                      <span className="text-slate-200">
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </p>
                    <time
                      className="text-xs text-slate-500"
                      dateTime={review.createdAt}
                    >
                      {new Date(review.createdAt).toLocaleDateString("en-BD", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-700">
                    “{review.comment}”
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                    <span className="font-medium text-slate-600">
                      {review.buyerProfile?.name || "Verified buyer"}
                    </span>
                    <Link
                      href={`/products/${review.product._id}`}
                      className="truncate font-semibold text-orange-700 hover:text-orange-800"
                    >
                      {review.product.name}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-semibold text-slate-800">Reviews are on the way</p>
              <p className="mt-2 text-sm text-slate-500">
                Verified buyer reviews will appear here.
              </p>
            </div>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
