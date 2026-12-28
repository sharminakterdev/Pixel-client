"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

interface Review {
  _id: string;
  rating: number;
  comment: string;
  product: string | { _id: string };
}

interface ReviewsResponse {
  success: boolean;
  message?: string;
  reviews?: Review[];
}

export default function ProductReviewForm({
  productId,
}: {
  productId: string;
}) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const role = session?.user
    ? (session.user as typeof session.user & { role?: string }).role
    : undefined;
  const [review, setReview] = useState<Review | null>(null);
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [reviewLoaded, setReviewLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (isPending || !session?.user || role !== "buyer") return;

    const controller = new AbortController();
    fetch(`${API_BASE_URL}/api/reviews/buyer`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then(async (response) => {
        const result: ReviewsResponse = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load your review.");
        }
        const current = result.reviews?.find((item) => {
          const id = typeof item.product === "string" ? item.product : item.product._id;
          return id === productId;
        });
        if (current) {
          setReview(current);
          setRating(String(current.rating));
          setComment(current.comment);
        }
      })
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Unable to load your review."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setReviewLoaded(true);
      });

    return () => controller.abort();
  }, [isPending, productId, role, session?.user]);

  const saveReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        review
          ? `${API_BASE_URL}/api/reviews/${review._id}`
          : `${API_BASE_URL}/api/reviews/${productId}`,
        {
          method: review ? "PATCH" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rating: Number(rating), comment }),
        }
      );
      const result: { success: boolean; message?: string; data?: Review } =
        await response.json();
      if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Unable to save your review.");
      }

      setReview(result.data);
      setNotice(review ? "Your review has been updated." : "Thanks for sharing your review.");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to save your review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const deleteReview = async () => {
    if (!review || !window.confirm("Delete your review?")) return;
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/reviews/${review._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const result: { success: boolean; message?: string } = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete your review.");
      }
      setReview(null);
      setRating("5");
      setComment("");
      setNotice("Your review has been deleted.");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to delete your review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-38px_rgba(15,23,42,0.35)] sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
          Verified buyers
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
          Share your experience
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Reviews are available to buyers with a completed purchase of this product.
        </p>
      </div>

      {isPending ? (
        <p role="status" className="text-sm text-slate-500">Checking your account…</p>
      ) : !session?.user ? (
        <Link
          href="/login"
          className="inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          Sign in to leave a review
        </Link>
      ) : role !== "buyer" ? (
        <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Product reviews are reserved for buyers.
        </p>
      ) : (
        <form onSubmit={saveReview} className="space-y-4">
          <label className="block text-sm font-semibold text-slate-800">
            Your rating
            <select
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              disabled={submitting || !reviewLoaded}
              className="mt-2 block h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 sm:max-w-xs"
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>{value} {value === 1 ? "star" : "stars"}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold text-slate-800">
            Your review
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              minLength={1}
              maxLength={2000}
              required
              rows={4}
              disabled={submitting || !reviewLoaded}
              placeholder="What did you think about this digital product?"
              className="mt-2 block w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10"
            />
            <span className="mt-1 block text-right text-xs font-normal text-slate-400">
              {comment.length}/2000
            </span>
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {notice && <p role="status" className="text-sm text-emerald-700">{notice}</p>}
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={submitting || !reviewLoaded || !comment.trim()}
              className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/15 transition hover:-translate-y-0.5 hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Saving…" : review ? "Update review" : "Submit review"}
            </button>
            {review && (
              <button
                type="button"
                onClick={deleteReview}
                disabled={submitting}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
              >
                Delete review
              </button>
            )}
          </div>
          {!reviewLoaded && <p role="status" className="text-sm text-slate-500">Loading your review…</p>}
        </form>
      )}
    </section>
  );
}
