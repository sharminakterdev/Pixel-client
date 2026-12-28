
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";

type ApplicationStatus = "pending" | "approved" | "rejected";

type Application = {
  _id: string;
  storeName: string;
  status: ApplicationStatus;
  rejectionReason?: string;
  createdAt: string;
  reviewedAt?: string;
};

export default function BecomeSellerPage() {
  const [formData, setFormData] = useState({
    storeName: "",
    description: "",
    category: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  const [application, setApplication] = useState<Application | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchStatus = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/seller-applications/mine`,
          {
            credentials: "include",
            signal: controller.signal,
          }
        );

        if (!response.ok) return;

        const result = await response.json();
        if (!controller.signal.aborted && result.success) {
          setApplication(result.data ?? null);
        }
      } catch {
        // Guest or network issue — the form stays usable.
      } finally {
        if (!controller.signal.aborted) setStatusLoading(false);
      }
    };

    fetchStatus();

    return () => controller.abort();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setMessageType("success");

    try {
      const response = await fetch(`${API_BASE_URL}/api/seller-applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessageType("success");
      setMessage("Seller application submitted successfully!");
      setFormData({ storeName: "", description: "", category: "", reason: "" });
      if (data.data) setApplication(data.data);
    } catch (error) {
      setMessageType("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const statusStyles: Record<ApplicationStatus, string> = {
    pending: "border-amber-200 bg-amber-50 text-amber-700",
    approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
    rejected: "border-red-200 bg-red-50 text-red-700",
  };

  const statusLabels: Record<ApplicationStatus, string> = {
    pending: "Pending review",
    approved: "Approved",
    rejected: "Rejected",
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Become a Seller</h1>
          <p className="mt-2 text-gray-500">
            Submit your application to start selling on PixelMart.
          </p>
        </div>

        {!statusLoading && application && (
          <div
            role="status"
            className={`mb-8 rounded-xl border p-5 text-left ${statusStyles[application.status]}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">
                {application.storeName}
              </p>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wide">
                {statusLabels[application.status]}
              </span>
            </div>
            <p className="mt-2 text-sm">
              {application.status === "pending" &&
                "Your application is being reviewed by our team."}
              {application.status === "approved" &&
                "You are an approved seller. Open your dashboard to start listing products."}
              {application.status === "rejected" &&
                (application.rejectionReason ||
                  "Your application was not approved this time.")}
            </p>
            <p className="mt-2 text-xs opacity-70">
              Submitted{" "}
              {new Date(application.createdAt).toLocaleDateString("en-BD")}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Store Name</label>
            <input
              name="storeName"
              value={formData.storeName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your store name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Business Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              placeholder="Describe your business"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Product Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">Select category</option>
              <option value="templates">Templates</option>
              <option value="graphics">Graphics & Design</option>
              <option value="ebooks">E-books</option>
              <option value="software">Software</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Why do you want to become a seller?
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
              rows={4}
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              placeholder="Tell us why you want to sell on PixelMart"
            />
          </div>

          {message && (
            <p
              role={messageType === "error" ? "alert" : "status"}
              className={`text-center text-sm font-medium ${
                messageType === "error" ? "text-red-600" : "text-green-600"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black px-5 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </main>
  );
}
