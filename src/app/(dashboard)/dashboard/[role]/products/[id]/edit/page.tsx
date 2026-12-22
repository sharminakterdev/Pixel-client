
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    thumbnail: "",
    productFile: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/products/my-products", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((result) => {
        const product = result.data?.find((p: { _id: string }) => p._id === id);

        if (!product) {
          alert("Product not found");
          return;
        }

        setForm({
          name: product.name,
          description: product.description,
          price: String(product.price),
          category: product.category,
          thumbnail: product.thumbnail,
          productFile: product.productFile,
        });
      })
      .catch(() => alert("Failed to load product"));
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.message);

      alert("Product updated! Waiting for admin approval.");
      router.push("/dashboard/seller/products");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={form.name} onChange={handleChange}
          placeholder="Product Name" className="w-full rounded-lg border p-3" required />

        <textarea name="description" value={form.description}
          onChange={handleChange} placeholder="Description"
          className="w-full rounded-lg border p-3" required />

        <input type="number" name="price" value={form.price}
          onChange={handleChange} placeholder="Price (BDT)"
          className="w-full rounded-lg border p-3" min="1" required />

        <select name="category" value={form.category}
          onChange={handleChange} className="w-full rounded-lg border p-3" required>
          <option value="">Select Category</option>
          {["Templates", "Graphics", "UI Kits", "Fonts", "Icons", "Courses", "Other"].map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <input type="url" name="thumbnail" value={form.thumbnail}
          onChange={handleChange} placeholder="Thumbnail URL"
          className="w-full rounded-lg border p-3" required />

        <input type="url" name="productFile" value={form.productFile}
          onChange={handleChange} placeholder="Product File URL"
          className="w-full rounded-lg border p-3" required />

        <button disabled={loading} className="w-full rounded-lg bg-orange-500 p-3 font-semibold text-white disabled:opacity-50">
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
}
