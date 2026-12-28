"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/api";

export default function PaymentCancelledClient({
  sessionId,
}: {
  sessionId?: string;
}) {
  const [message, setMessage] = useState("Your checkout was cancelled.");

  useEffect(() => {
    if (!sessionId) return;

    let active = true;
    fetch(`${API_BASE_URL}/api/orders/cancel`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to update the order.");
        }
        if (active) setMessage("Checkout cancelled. You have not been charged.");
      })
      .catch((error: unknown) => {
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : "Unable to update the order status."
          );
        }
      });

    return () => {
      active = false;
    };
  }, [sessionId]);

  return (
    <main className="flex min-h-[65vh] items-center justify-center px-4 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
          Checkout cancelled
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">
          Your purchase was not completed
        </h1>
        <p role="status" className="mt-4 text-gray-600">{message}</p>
        <Link
          href="/explore-products"
          className="mt-7 inline-flex rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Return to products
        </Link>
      </section>
    </main>
  );
}
