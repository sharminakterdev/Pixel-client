
"use client";

import { useEffect, useState } from "react";

type Review = {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  buyer: string;
  product: {
    _id: string;
    name: string;
  };
};

export default function SellerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [products, setProducts] = useState<Review["product"][]>([]);
  const [productId, setProductId] = useState("");
  const [rating, setRating] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/reviews/seller", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) throw new Error(data.message);
        setProducts(
          data.reviews.reduce((list: Review["product"][], review: Review) => {
            if (!list.some((p) => p._id === review.product._id)) {
              list.push(review.product);
            }
            return list;
          }, [])
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (productId) params.set("productId", productId);
    if (rating) params.set("rating", rating);

    setLoading(true);

    fetch(`http://localhost:5000/api/reviews/seller?${params}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) throw new Error(data.message);
        setReviews(data.reviews);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [productId, rating]);

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Customer Reviews</h1>

      <div className="flex flex-wrap gap-3">
        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="rounded-lg border p-2"
        >
          <option value="">All Products</option>
          {products.map((product) => (
            <option key={product._id} value={product._id}>
              {product.name}
            </option>
          ))}
        </select>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="rounded-lg border p-2"
        >
          <option value="">All Ratings</option>
          {[5, 4, 3, 2, 1].map((value) => (
            <option key={value} value={value}>
              {value} Stars
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading reviews...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : reviews.length === 0 ? (
        <p className="rounded-lg border p-8 text-center text-gray-500">
          No reviews found.
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review._id} className="rounded-lg border p-5">
              <h3 className="font-semibold">{review.product.name}</h3>

              <p className="my-2 text-yellow-500">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>

              <p className="text-gray-700">{review.comment}</p>

              <p className="mt-3 text-xs text-gray-500">
                Buyer: {review.buyer} |{" "}
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
