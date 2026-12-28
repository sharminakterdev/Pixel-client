import { Suspense } from "react";
import ExploreProductsClient from "./explore-products-client";

export default function ExploreProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 px-4 py-12">
          <div className="mx-auto max-w-7xl">
            <p role="status" className="py-20 text-center text-gray-600">
              Loading products...
            </p>
          </div>
        </main>
      }
    >
      <ExploreProductsClient />
    </Suspense>
  );
}
