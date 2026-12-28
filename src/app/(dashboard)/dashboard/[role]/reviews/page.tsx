"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Review = {
  _id: string;
  rating: number;
  comment: string;
  buyer: string;
  buyerProfile?: { name?: string; image?: string } | null;
  createdAt: string;
  isRemoved?: boolean;
  moderationReason?: string;
  product: {
    _id: string;
    name: string;
  };
};

export default function ReviewsPage() {
  const { role } = useParams<{ role: string }>();

  const isAdmin = role === "admin";
  const isBuyer = role === "buyer";

  const [reviews, setReviews] = useState<Review[]>([]);
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReviews = async () => {
    try {
      const endpoint = isAdmin
        ? `${API_BASE_URL}/api/admin/reviews`
        : isBuyer
          ? `${API_BASE_URL}/api/reviews/buyer`
          : `${API_BASE_URL}/api/reviews/seller`;

      const res = await fetch(endpoint, { credentials: "include" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch reviews");
      }

      setReviews(data.reviews || []);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    queueMicrotask(fetchReviews);
  }, [role]);

  const handleRemove = async (id: string) => {
    const reason = window.prompt("Why are you removing this review?");
    if (!reason?.trim()) return;

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/admin/reviews/${id}/remove`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ reason }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setReviews((prev) =>
        prev.map((review) =>
          review._id === id
            ? { ...review, isRemoved: true, moderationReason: reason }
            : review
        )
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to remove review");
    }
  };

  const filteredReviews = reviews.filter((review) => {
    const keyword = search.toLowerCase();

    return (
      (review.product?.name || "").toLowerCase().includes(keyword) ||
      review.buyer.toLowerCase().includes(keyword) ||
      review.comment.toLowerCase().includes(keyword)
    ) && (!rating || review.rating === Number(rating));
  });

  if (loading) return <p className="p-6">Loading reviews...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold">
          {isAdmin ? "Review Management" : isBuyer ? "My Reviews" : "Customer Reviews"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isAdmin
            ? "Manage customer reviews."
            : isBuyer
              ? "View your submitted reviews."
              : "View reviews of your products."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">Total Reviews</p>
          <h2 className="text-2xl font-bold">{reviews.length}</h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">Average Rating</p>
          <h2 className="text-2xl font-bold">
            {reviews.length
              ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
              : "0.0"} ★
          </h2>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search reviews..."
          className="flex-1 rounded-lg border bg-background p-2"
        />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="rounded-lg border bg-background p-2"
        >
          <option value="">All Ratings</option>
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>{r} Stars</option>
          ))}
        </select>
      </div>

      {filteredReviews.length === 0 ? (
        <p className="rounded-lg border p-8 text-center">No reviews found.</p>
      ) : (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div key={review._id} className="rounded-xl border p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold">
                  {review.product?.name || "Unknown Product"}
                </h3>

                {isAdmin && (
                  <span className="text-xs text-muted-foreground">
                    {review.isRemoved ? "Removed" : "Active"}
                  </span>
                )}
              </div>

              <p className="my-2 text-yellow-500">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>

              <p>{review.comment}</p>

              <p className="mt-3 text-xs text-muted-foreground">
                {isBuyer
                  ? ""
                  : `Reviewer: ${review.buyerProfile?.name || review.buyer} | `}
                {new Date(review.createdAt).toLocaleDateString()}
              </p>

              {review.isRemoved && (
                <p className="mt-2 text-sm text-red-500">
                  Reason: {review.moderationReason}
                </p>
              )}

              {isAdmin && !review.isRemoved && (
                <button
                  onClick={() => handleRemove(review._id)}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
                >
                  Remove Review
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}