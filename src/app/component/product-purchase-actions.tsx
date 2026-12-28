"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

interface PurchaseActionsProps {
  productId: string;
}

export default function PurchaseActions({ productId }: PurchaseActionsProps) {
  const { data: session, isPending } = authClient.useSession();
  const role = session?.user
    ? (session.user as typeof session.user & { role?: string }).role
    : undefined;

  const productUrl = `/products/${productId}`;
  const loginUrl = `/login?callbackURL=${encodeURIComponent(productUrl)}`;

  const checkoutUrl = `/checkout?productId=${encodeURIComponent(
    productId
  )}`;

  if (isPending) {
    return (
      <div className="mt-6" role="status" aria-label="Checking your account">
        <div className="h-12 animate-pulse rounded-xl bg-gray-100" />
      </div>
    );
  }

  const signedIn = Boolean(session?.user);

  return (
    <div className="mt-6 space-y-3">
      {signedIn && role === "buyer" ? (
        <>
          <Link
            href={checkoutUrl}
            className="block w-full rounded-xl bg-orange-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-orange-700"
          >
            Buy Now
          </Link>
        </>
      ) : (
        <Link
          href={loginUrl}
          className="block w-full rounded-xl bg-orange-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-orange-700"
        >
          Sign in to purchase
        </Link>
      )}

      <p className="text-center text-xs text-gray-400">
        {signedIn && role === "buyer"
          ? "Secure checkout is processed by Stripe."
          : "A buyer account is required to purchase this product."}
      </p>
    </div>
  );
}
