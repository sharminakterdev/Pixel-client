
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Plus, Package, Pencil, Trash2, Loader2, Check, X } from "lucide-react";

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  thumbnail: string;
  status: "pending" | "approved" | "rejected";
  totalSales: number;
}

export default function ProductsPage() {
  const { role } = useParams<{ role: string }>();
  const isAdmin = role === "admin";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const url = isAdmin
        ? "http://localhost:5000/api/admin/products/pending"
        : "http://localhost:5000/api/products/my-products";

      const res = await fetch(url, { credentials: "include" });
      const result = await res.json();

      if (!res.ok) throw new Error(result.message);

      setProducts(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (role === "admin" || role === "seller") fetchProducts();
    else setLoading(false);
  }, [role]);

  const handleAction = async (id: string, action: string) => {
    const confirmed = window.confirm(`Are you sure you want to ${action}?`);
    if (!confirmed) return;

    try {
      const url = isAdmin
        ? `http://localhost:5000/api/admin/products/${id}/${action}`
        : `http://localhost:5000/api/products/${id}`;

      const res = await fetch(url, {
        method: isAdmin ? "PATCH" : "DELETE",
        credentials: "include",
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      if (isAdmin) {
        setProducts((prev) =>
          prev.map((p) =>
            p._id === id
              ? { ...p, status: action === "approve" ? "approved" : "rejected" }
              : p
          )
        );
      } else {
        setProducts((prev) => prev.filter((p) => p._id !== id));
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (loading) {
    return <div className="flex min-h-64 justify-center items-center"><Loader2 className="animate-spin" /></div>;
  }

  if (error) return <p className="rounded-xl bg-red-50 p-5 text-red-600">{error}</p>;

  if (!isAdmin && role !== "seller") return <p>Access denied.</p>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">{isAdmin ? "Product Management" : "My Products"}</h1>
          <p className="text-sm text-gray-500">
            {isAdmin ? "Review and manage submitted products." : "Manage your products."}
          </p>
        </div>

        {!isAdmin && (
          <Link href="/dashboard/seller/products/add" className="rounded-lg bg-orange-500 px-4 py-2 text-white">
            <Plus className="inline" size={18} /> Add Product
          </Link>
        )}
      </div>

      {!isAdmin && (
        <div className="grid grid-cols-3 gap-4">
          {["Total", "Approved", "Pending"].map((label, i) => (
            <div key={label} className="rounded-xl border bg-white p-5">
              <p className="text-sm text-gray-500">{label} Products</p>
              <h2 className="text-2xl font-bold">
                {i === 0 ? products.length : products.filter((p) => p.status === (i === 1 ? "approved" : "pending")).length}
              </h2>
            </div>
          ))}
        </div>
      )}

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-white p-12 text-center">
          <Package className="mx-auto text-gray-400" size={40} />
          <h3 className="mt-3 font-semibold">No Products Yet</h3>
          {!isAdmin && <Link className="text-orange-500" href="/dashboard/seller/products/add">Add your first product</Link>}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                {["Product", "Category", "Price", "Status", ...(!isAdmin ? ["Sales"] : []), "Actions"].map((h) => (
                  <th key={h} className="p-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.thumbnail} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                      {p.name}
                    </div>
                  </td>
                  <td className="p-4">{p.category}</td>
                  <td className="p-4">৳{p.price.toLocaleString("en-BD")}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      p.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : p.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  {!isAdmin && <td className="p-4">{p.totalSales ?? 0}</td>}
                  <td className="p-4">
                    {isAdmin ? (
                      p.status === "pending" ? (
                        <div className="flex gap-3">
                          <button onClick={() => handleAction(p._id, "approve")} className="text-green-600" title="Approve"><Check /></button>
                          <button onClick={() => handleAction(p._id, "reject")} className="text-red-600" title="Reject"><X /></button>
                        </div>
                      ) : (
                        <span className="text-gray-400">Reviewed</span>
                      )
                    ) : (
                      <div className="flex gap-3">
                        <Link href={`/dashboard/seller/products/${p._id}/edit`}><Pencil size={18} /></Link>
                        <button onClick={() => handleAction(p._id, "delete")} className="text-red-500"><Trash2 size={18} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
