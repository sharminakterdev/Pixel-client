import { notFound } from "next/navigation";
import AdminOverview from "@/components/dashboard/admin-overview";
import SellerOverview from "@/components/dashboard/seller-overview";
import BuyerOverview from "@/components/dashboard/buyer-overview";

export const instant = false;

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;

  const titles: Record<string, string> = {
    admin: "Admin Dashboard",
    seller: "Seller Dashboard",
    buyer: "Buyer Dashboard",
  };

  const title = titles[role];

  if (!title) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900">
        {title}
      </h1>

      <p className="mt-2 text-gray-600">
        Welcome to PixelMart.
      </p>

      {role === "admin" && <AdminOverview />}

      {role === "seller" && <SellerOverview />}
      {role === "buyer" && <BuyerOverview />}
    </div>
  );
}
