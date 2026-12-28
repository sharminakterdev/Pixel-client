
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";

type Application = {
  _id: string;
  userName: string;
  userEmail: string;
  storeName: string;
  description: string;
  category: string;
  reason: string;
  status: string;
};

export default function SellerApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchApplications = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/seller-applications`, {
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);
      setApplications(data.data);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const reviewApplication = async (id: string, status: "approved" | "rejected") => {
    const rejectionReason =
      status === "rejected" ? window.prompt("Enter rejection reason:") : "";

    if (status === "rejected" && !rejectionReason?.trim()) return;

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/admin/seller-applications/${id}/review`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status, rejectionReason }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage(`Application ${status} successfully.`);
      fetchApplications();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Review failed.");
    }
  };

  useEffect(() => {
    queueMicrotask(fetchApplications);
  }, []);

  if (loading) return <p className="p-6">Loading applications...</p>;

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Seller Applications</h1>
        <p className="text-sm text-gray-500">Review and manage seller requests.</p>
      </div>

      {message && <p className="text-sm text-blue-600">{message}</p>}

      {applications.length === 0 ? (
        <p className="rounded-lg border p-6 text-gray-500">No applications found.</p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="space-y-3 rounded-xl border bg-white p-5">
              <div className="flex flex-wrap justify-between gap-2">
                <h2 className="font-semibold">{app.storeName}</h2>
                <span className="capitalize text-sm font-medium">{app.status}</span>
              </div>

              <p className="text-sm text-gray-600">
                {app.userName} · {app.userEmail}
              </p>

              <p className="text-sm"><b>Category:</b> {app.category}</p>
              <p className="text-sm"><b>Description:</b> {app.description}</p>
              <p className="text-sm"><b>Reason:</b> {app.reason}</p>

              {app.status === "pending" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => reviewApplication(app._id, "approved")}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => reviewApplication(app._id, "rejected")}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
