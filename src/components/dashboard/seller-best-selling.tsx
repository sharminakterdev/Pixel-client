"use client";

import Image from "next/image";
import { Package, Star } from "lucide-react";

interface BestSellingProduct {
  _id: string;
  name: string;
  price: number;
  thumbnail: string;
  status: "pending" | "approved" | "rejected";
  totalSales: number;
  rating: number;
}

interface SellerBestSellingProps {
  products: BestSellingProduct[];
}

const SellerBestSelling = ({ products }: SellerBestSellingProps) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900">
          Best Selling Products
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Your top-performing products.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <Package size={38} className="text-gray-300" />
          <p className="mt-3 font-medium text-gray-700">
            No products available
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Your products will appear here after submission.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Sales</th>
                <th className="px-6 py-4 font-semibold">Rating</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex min-w-48 items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        {product.thumbnail ? (
                          <Image
                            src={product.thumbnail}
                            alt={product.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <Package className="m-3 text-gray-400" size={20} />
                        )}
                      </div>

                      <span className="font-medium text-gray-800">
                        {product.name}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-700">
                    ৳{product.price.toLocaleString("en-BD")}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-700">
                    {product.totalSales.toLocaleString()}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-gray-700">
                      <Star size={15} className="fill-yellow-400 text-yellow-400" />
                      {product.rating.toFixed(1)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                        product.status === "approved"
                          ? "bg-emerald-50 text-emerald-700"
                          : product.status === "pending"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-red-50 text-red-700"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default SellerBestSelling;