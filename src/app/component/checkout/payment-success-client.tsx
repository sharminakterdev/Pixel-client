"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/api";

export default function PaymentSuccessClient({
  sessionId,
}: {
  sessionId?: string;
}) {
  const [message, setMessage] = useState(
    sessionId ? "Confirming your payment…" : "No payment session was provided."
  );
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!sessionId) return;

    let active = true;
    fetch(`${API_BASE_URL}/api/orders/confirm`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Payment confirmation failed.");
        }
        if (active) {
          setConfirmed(true);
          setMessage("Your payment was confirmed and the order is complete.");
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : "Unable to confirm your payment."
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
        <p className="text-sm font-bold uppercase tracking-widest text-green-700">
          {confirmed ? "Payment successful" : "Payment status"}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">
          {confirmed ? "Thank you for your purchase" : "Checking your order"}
        </h1>
        <p role="status" className="mt-4 text-gray-600">{message}</p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            href="/dashboard/buyer/purchases"
            className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            View purchases
          </Link>
          <Link
            href="/explore-products"
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Explore products
          </Link>
        </div>
      </section>
    </main>
  );
}
