
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  FileArchive,
  ImagePlus,
  Info,
  Loader2,
  PackagePlus,
  Plus,
} from "lucide-react";

const MAX_PRODUCT_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_PRODUCT_FILE_EXTENSIONS = [
  ".ai",
  ".css",
  ".docx",
  ".epub",
  ".eps",
  ".fig",
  ".html",
  ".jpeg",
  ".jpg",
  ".js",
  ".json",
  ".pdf",
  ".png",
  ".pptx",
  ".psd",
  ".sketch",
  ".svg",
  ".txt",
  ".xd",
  ".zip",
];

const getFileExtension = (fileName: string) =>
  fileName.slice(fileName.lastIndexOf(".")).toLowerCase();

const isValidWebUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

export default function AddProductPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryError, setCategoryError] = useState("");
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [productFile, setProductFile] = useState<File | null>(null);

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
        setCategoryError(
          result.data.length === 0 ? "No active categories are available yet." : ""
        );
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setCategoryError(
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

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    thumbnail: "",
    shortDescription: "",
    previewImages: "",
    tags: "",
    fileType: "",
    fileSize: "",
    discountPrice: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleProductFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0] || null;
    setError("");

    if (!selectedFile) {
      setProductFile(null);
      setFormData((previous) => ({ ...previous, fileType: "", fileSize: "" }));
      return;
    }

    const extension = getFileExtension(selectedFile.name);
    if (!ALLOWED_PRODUCT_FILE_EXTENSIONS.includes(extension)) {
      setProductFile(null);
      setFormData((previous) => ({ ...previous, fileType: "", fileSize: "" }));
      event.target.value = "";
      setError("Choose a supported file type, such as ZIP, PDF, PSD, or FIG.");
      return;
    }

    if (selectedFile.size === 0 || selectedFile.size > MAX_PRODUCT_FILE_SIZE) {
      setProductFile(null);
      setFormData((previous) => ({ ...previous, fileType: "", fileSize: "" }));
      event.target.value = "";
      setError("The product file must be larger than 0 bytes and 10 MB or smaller.");
      return;
    }

    setProductFile(selectedFile);
    setFormData((previous) => ({
      ...previous,
      fileType: extension.slice(1).toUpperCase(),
      fileSize: `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim()) {
      setError("Enter a product name.");
      return;
    }
    if (!categories.includes(formData.category)) {
      setError("Choose an active product category.");
      return;
    }
    if (!formData.shortDescription.trim()) {
      setError("Add a short description for product cards.");
      return;
    }
    if (!formData.description.trim()) {
      setError("Add the full product description.");
      return;
    }
    if (!formData.thumbnail.trim() || !isValidWebUrl(formData.thumbnail.trim())) {
      setError("Enter a valid http or https thumbnail image URL.");
      return;
    }
    const previewImages = formData.previewImages
      .split(/\r?\n/)
      .map((image) => image.trim())
      .filter(Boolean);
    if (previewImages.length === 0 || previewImages.some((image) => !isValidWebUrl(image))) {
      setError("Add at least one valid http or https preview image URL.");
      return;
    }
    const tags = formData.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    if (tags.length === 0) {
      setError("Add at least one product tag.");
      return;
    }
    const price = Number(formData.price);
    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a regular price greater than zero.");
      return;
    }
    const discountPrice = formData.discountPrice
      ? Number(formData.discountPrice)
      : null;
    if (
      discountPrice !== null &&
      (!Number.isFinite(discountPrice) ||
        discountPrice < 0 ||
        discountPrice >= price)
    ) {
      setError("The discount price must be zero or more and lower than the regular price.");
      return;
    }
    if (!productFile) {
      setError("Choose a downloadable product file.");
      return;
    }
    if (
      !ALLOWED_PRODUCT_FILE_EXTENSIONS.includes(
        getFileExtension(productFile.name)
      )
    ) {
      setError("Choose a supported digital product file.");
      return;
    }
    if (productFile.size === 0 || productFile.size > MAX_PRODUCT_FILE_SIZE) {
      setError("The product file must be larger than 0 bytes and 10 MB or smaller.");
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();
      payload.set("name", formData.name.trim());
      payload.set("description", formData.description.trim());
      payload.set("shortDescription", formData.shortDescription.trim());
      payload.set("price", String(price));
      payload.set(
        "discountPrice",
        discountPrice === null ? "" : String(discountPrice)
      );
      payload.set("category", formData.category);
      payload.set("thumbnail", formData.thumbnail.trim());
      payload.set("fileType", formData.fileType);
      payload.set("fileSize", formData.fileSize);
      payload.set("previewImages", JSON.stringify(previewImages));
      payload.set("tags", JSON.stringify(tags));
      payload.set("productFile", productFile);

      const response = await fetch(`${API_BASE_URL}/api/products`, {
        method: "POST",
        credentials: "include",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Failed to add product");
      }

      alert("Product submitted successfully! Waiting for admin approval.");

      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-100";
  const labelClass = "block text-sm font-semibold text-slate-700";

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      <header className="space-y-5">
        <Link
          href="/dashboard/seller/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-orange-600"
        >
          <ArrowLeft size={16} />
          Back to My Products
        </Link>

        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 px-6 py-8 text-white shadow-lg sm:px-9 sm:py-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-orange-200">
                <PackagePlus size={14} />
                Seller workspace
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Add a digital product
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                Share the details, showcase your work, and submit it for
                administrator review.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                <Info size={19} />
              </span>
              <span>
                <span className="block text-xs text-slate-300">After submission</span>
                <span className="mt-0.5 block text-sm font-semibold">Pending approval</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <PackagePlus size={19} />
              </span>
              <div>
                <h2 className="font-bold text-slate-900">Product details</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Give buyers a clear idea of what they will get.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="product-name" className={labelClass}>
                  Product name <span className="text-red-500">*</span>
                </label>
                <input
                  id="product-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Minimal Portfolio Website Kit"
                  className={inputClass}
                  maxLength={120}
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="product-category" className={labelClass}>
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  id="product-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                  required
                  disabled={categoriesLoading || categories.length === 0}
                >
                  <option value="">
                    {categoriesLoading ? "Loading categories..." : "Select a category"}
                  </option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {categoryError && (
                  <p role="alert" className="text-xs leading-5 text-amber-700">
                    {categoryError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="product-tags" className={labelClass}>
                  Tags <span className="text-red-500">*</span>
                </label>
                <input
                  id="product-tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="portfolio, minimal, responsive"
                  className={inputClass}
                  required
                />
                <p className="text-xs text-slate-400">Separate tags with commas.</p>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="product-short-description" className={labelClass}>
                  Short description <span className="text-red-500">*</span>
                </label>
                <input
                  id="product-short-description"
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  maxLength={240}
                  placeholder="A concise summary shown on product cards"
                  className={inputClass}
                  required
                />
                <p className="text-right text-xs text-slate-400">
                  {formData.shortDescription.length}/240
                </p>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="product-description" className={labelClass}>
                  Full description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="product-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the product, its features, and what is included..."
                  rows={5}
                  className={`${inputClass} resize-y`}
                  required
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <ImagePlus size={19} />
              </span>
              <div>
                <h2 className="font-bold text-slate-900">Product imagery</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add a thumbnail and at least one preview image URL.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="product-thumbnail" className={labelClass}>
                  Thumbnail image URL <span className="text-red-500">*</span>
                </label>
                <input
                  id="product-thumbnail"
                  type="url"
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="https://example.com/thumbnail.jpg"
                  className={inputClass}
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="product-preview-images" className={labelClass}>
                  Preview image URLs <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="product-preview-images"
                  name="previewImages"
                  value={formData.previewImages}
                  onChange={handleChange}
                  rows={3}
                  placeholder={"Add one image URL per line"}
                  className={`${inputClass} resize-y`}
                  required
                />
                <p className="text-xs text-slate-400">
                  Use publicly viewable http or https image links, one per line.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <FileArchive size={19} />
              </span>
              <div>
                <h2 className="font-bold text-slate-900">Pricing & download</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Set your price and attach the digital item buyers receive.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="product-price" className={labelClass}>
                  Regular price (BDT) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-semibold text-slate-400">
                    ৳
                  </span>
                  <input
                    id="product-price"
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    min="0.01"
                    step="0.01"
                    className={`${inputClass} pl-9`}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="product-discount-price" className={labelClass}>
                  Discount price <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-semibold text-slate-400">
                    ৳
                  </span>
                  <input
                    id="product-discount-price"
                    type="number"
                    name="discountPrice"
                    value={formData.discountPrice}
                    onChange={handleChange}
                    min="0"
                    max={formData.price ? Number(formData.price) - 0.01 : undefined}
                    step="0.01"
                    placeholder="No discount"
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="product-file" className={labelClass}>
                  Digital product file <span className="text-red-500">*</span>
                </label>
                <label
                  htmlFor="product-file"
                  className="flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-5 py-7 text-center transition hover:border-orange-400 hover:bg-orange-50/40"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-orange-600 shadow-sm">
                    <FileArchive size={22} />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-slate-800">
                    {productFile ? productFile.name : "Choose a file to upload"}
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    ZIP, PDF, PSD, FIG and other supported formats · Max 10 MB
                  </span>
                  {productFile && (
                    <span className="mt-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                      {formData.fileType} · {formData.fileSize}
                    </span>
                  )}
                  <input
                    id="product-file"
                    type="file"
                    accept={ALLOWED_PRODUCT_FILE_EXTENSIONS.join(",")}
                    onChange={handleProductFileChange}
                    className="sr-only"
                    required
                  />
                </label>
                <p className="text-xs text-slate-400">
                  File type and size are detected from your selected file.
                </p>
              </div>
            </div>
          </section>

          <div className="flex flex-col-reverse justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:p-5">
            <Link
              href="/dashboard/seller/products"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading || categoriesLoading || categories.length === 0}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting for review...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Submit for approval
                </>
              )}
            </button>
          </div>
        </form>

        <aside className="space-y-4 lg:sticky lg:top-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Submission checklist</h2>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              Complete each section before sending your product for review.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "Product details & active category",
                "Thumbnail and preview images",
                "Price, tags & supported file",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
              <Info size={17} />
              What happens next?
            </div>
            <p className="mt-2 text-sm leading-6 text-amber-800">
              Your submission will be marked pending and reviewed by an
              administrator before it can be published.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}