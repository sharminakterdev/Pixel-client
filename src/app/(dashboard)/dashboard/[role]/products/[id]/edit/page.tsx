
"use client";
import { API_BASE_URL } from "@/lib/api";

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
  });
  const [productFile, setProductFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/product-discovery/categories`,
          { signal: controller.signal, cache: "no-store" }
        );
        const result = await response.json();
        if (!response.ok || !result.success || !Array.isArray(result.data)) {
          throw new Error(result.message || "Failed to load active categories.");
        }
        setCategories(result.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Unable to load active categories."
          );
        }
      } finally {
        if (!controller.signal.aborted) setCategoriesLoading(false);
      }
    };

    fetchCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products/my-products`, {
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
        });
      })
      .catch(() => alert("Failed to load product"));
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Active categories plus the product's current value, so legacy categories
  // that predate category management stay selectable when editing.
  const categoryOptions = categories.includes(form.category)
    ? categories
    : form.category
      ? [...categories, form.category]
      : categories;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (productFile && productFile.size > 10 * 1024 * 1024) {
      setError("Product files must be 10 MB or smaller.");
      return;
    }
    if (!form.name.trim()) {
      setError("Enter a product name.");
      return;
    }
    if (!categoryOptions.includes(form.category)) {
      setError("Choose an active product category.");
      return;
    }
    setLoading(true);

    try {
      const payload = new FormData();
      payload.set("name", form.name);
      payload.set("description", form.description);
      payload.set("price", String(Number(form.price)));
      payload.set("category", form.category);
      payload.set("thumbnail", form.thumbnail);
      if (productFile) payload.set("productFile", productFile);

      const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "PATCH",
        credentials: "include",
        body: payload,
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
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <input name="name" value={form.name} onChange={handleChange}
          placeholder="Product Name" className="w-full rounded-lg border p-3" required />

        <textarea name="description" value={form.description}
          onChange={handleChange} placeholder="Description"
          className="w-full rounded-lg border p-3" required />

        <input type="number" name="price" value={form.price}
          onChange={handleChange} placeholder="Price (BDT)"
          className="w-full rounded-lg border p-3" min="1" required />

        <select name="category" value={form.category}
          onChange={handleChange} className="w-full rounded-lg border p-3" required
          disabled={categoriesLoading}>
          <option value="">
            {categoriesLoading ? "Loading categories..." : "Select Category"}
          </option>
          {categoryOptions.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <input type="url" name="thumbnail" value={form.thumbnail}
          onChange={handleChange} placeholder="Thumbnail URL"
          className="w-full rounded-lg border p-3" required />

        <label className="block text-sm font-medium text-gray-700">
          Replace downloadable file (optional)
          <input
            type="file"
            name="productFile"
            accept=".ai,.css,.docx,.epub,.eps,.fig,.html,.jpeg,.jpg,.js,.json,.pdf,.png,.pptx,.psd,.sketch,.svg,.txt,.xd,.zip"
            onChange={(event) => setProductFile(event.target.files?.[0] || null)}
            className="mt-2 w-full rounded-lg border p-3"
          />
        </label>

        <button disabled={loading} className="w-full rounded-lg bg-orange-500 p-3 font-semibold text-white disabled:opacity-50">
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
}
