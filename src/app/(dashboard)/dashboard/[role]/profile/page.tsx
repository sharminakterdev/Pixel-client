
"use client";

import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  FileText,
  Pencil,
  Save,
  X,
  ShieldCheck,
  Store,
  Camera,
  Loader2,
  CheckCircle2,
} from "lucide-react";

type SellerProfile = {
  name: string;
  email: string;
  bio?: string;
  phone?: string;
};

export default function SellerProfilePage() {
  const [profile, setProfile] = useState<SellerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    phone: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/seller/profile",
          { credentials: "include" }
        );

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to load profile");
        }

        setProfile(result.data);
        setFormData({
          name: result.data.name || "",
          bio: result.data.bio || "",
          phone: result.data.phone || "",
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(
        "http://localhost:5000/api/seller/profile",
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Profile update failed");
      }

      setProfile((prev) =>
        prev ? { ...prev, ...formData } : prev
      );

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (!profile) return;

    setFormData({
      name: profile.name,
      bio: profile.bio || "",
      phone: profile.phone || "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="m-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
        {error || "Profile not found."}
      </div>
    );
  }

  const initial = profile.name?.charAt(0)?.toUpperCase() || "S";

  return (
    <div className="min-h-screen bg-[#FAFAF9] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
              <Store size={16} />
              Seller Dashboard
              <span className="text-gray-400">/</span>
              Profile
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information and seller account.
            </p>
          </div>

          {!editing && (
            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setEditing(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-700"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>

        {/* Messages */}
        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {/* Profile Hero */}
        <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
          <div className="relative h-36 overflow-hidden bg-gradient-to-r from-orange-700 via-orange-600 to-amber-500 sm:h-44">
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-24 right-40 h-64 w-64 rounded-full border-[35px] border-white/10" />

            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <ShieldCheck size={15} />
              Seller Account
            </div>
          </div>

          <div className="px-5 pb-7 sm:px-8">
            <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-orange-100 text-4xl font-bold text-orange-700 shadow-lg">
                  {initial}
                </div>

                <div className="pb-2">
                  <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    {profile.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="pb-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700 ring-1 ring-green-100">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Active Seller
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* Personal Information */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your personal and contact details.
                </p>
              </div>

              <div className="hidden h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 sm:flex">
                <UserRound size={21} />
              </div>
            </div>

            {editing ? (
              <form onSubmit={handleUpdate} className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    disabled
                    value={profile.email}
                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500"
                  />
                  <p className="mt-2 text-xs text-gray-400">
                    Email address cannot be changed here.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <input
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Seller Bio
                  </label>
                  <textarea
                    rows={4}
                    value={formData.bio}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        bio: e.target.value,
                      })
                    }
                    placeholder="Tell buyers about yourself..."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    <X size={17} />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                <InfoCard
                  icon={<UserRound size={19} />}
                  label="Full Name"
                  value={profile.name}
                />

                <InfoCard
                  icon={<Mail size={19} />}
                  label="Email Address"
                  value={profile.email}
                />

                <InfoCard
                  icon={<Phone size={19} />}
                  label="Phone Number"
                  value={profile.phone}
                />

                <InfoCard
                  icon={<FileText size={19} />}
                  label="Seller Bio"
                  value={profile.bio}
                />
              </div>
            )}
          </div>

          {/* Account Overview */}
          <div className="space-y-5">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Store size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Account Overview
                  </h3>
                  <p className="text-xs text-gray-500">
                    Your account details
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-5">
                <SummaryItem label="Account Type" value="Seller" />
                <SummaryItem label="Account Status" value="Active" />
                <SummaryItem label="Profile Name" value={profile.name} />
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-orange-600 to-amber-500 p-6 text-white shadow-lg shadow-orange-200">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                <ShieldCheck size={23} />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                Your Seller Account
              </h3>

              <p className="mt-2 text-sm leading-6 text-orange-50">
                Keep your profile information updated to help buyers know more about you.
              </p>
            </div>
          </div>
        </div>

        <p className="pb-3 text-center text-xs text-gray-400">
          PixelMart Seller Account
        </p>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
}) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-[#FAFAF9] p-5 transition duration-200 hover:border-orange-200 hover:bg-orange-50/50">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600 transition group-hover:bg-orange-600 group-hover:text-white">
        {icon}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-bold text-gray-800">
        {value || "Not provided"}
      </p>
    </div>
  );
}

function SummaryItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="break-all text-right text-sm font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
}
