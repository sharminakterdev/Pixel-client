"use client";
import Image from "next/image";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { usePathname } from "next/navigation";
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
  Loader2,
  CheckCircle2,
} from "lucide-react";

type UserProfile = {
  name: string;
  email: string;
  image?: string;
  bio?: string;
  phone?: string;
};

export default function ProfilePage() {
  const pathname = usePathname();

  const role = pathname.split("/")[2];

  const roleName =
    role === "seller"
      ? "Seller"
      : role === "admin"
        ? "Admin"
        : "Buyer";

  const profileUrl =
    `${API_BASE_URL}/api/${role}/profile`;

  const [profile, setProfile] =
    useState<UserProfile | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    bio: "",
    phone: "",
  });

  // Get profile
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(profileUrl, {
          credentials: "include",
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(
            result.message || "Failed to load profile"
          );
        }

        setProfile(result.data);

        setFormData({
          name: result.data.name || "",
          image: result.data.image || "",
          bio: result.data.bio || "",
          phone: result.data.phone || "",
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [profileUrl]);

  // Update profile
  const handleUpdate = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(profileUrl, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(
          result.message || "Profile update failed"
        );
      }

      setProfile((prev) =>
        prev ? { ...prev, ...formData } : prev
      );

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    if (!profile) return;

    setFormData({
      name: profile.name,
      image: profile.image || "",
      bio: profile.bio || "",
      phone: profile.phone || "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-sm font-medium text-gray-500">
        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
        <span>Loading your profile...</span>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto my-8 max-w-2xl rounded-2xl border border-red-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
          <X size={20} />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">
          Unable to load profile
        </h2>
        <p className="mt-2 text-sm leading-6 text-red-700">
          {error || "Profile not found."}
        </p>
      </div>
    );
  }

  const initial =
    profile.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="-mx-6 -my-6 bg-gray-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-500">
              <Store size={15} className="text-orange-600" />
              {roleName} Dashboard
              <span className="text-gray-300">/</span>
              Profile
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              My Profile
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your personal information and {roleName.toLowerCase()} account.
            </p>
          </div>

          {!editing && (
            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setEditing(true);
              }}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>

        {/* Error message */}
        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Success message */}
        {success && (
          <div role="status" className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {/* Profile Summary */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              {profile.image ? (
                <Image
                  src={profile.image}
                  alt=""
                  width={64}
                  height={64}
                  unoptimized
                  className="h-16 w-16 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl font-bold text-orange-700">
                  {initial}
                </div>
              )}

              <div className="min-w-0">
                <h2 className="break-words text-lg font-semibold text-gray-900 sm:text-xl">
                  {profile.name}
                </h2>

                <p className="mt-1 break-all text-sm text-gray-500">
                  {profile.email}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {roleName} account
                </p>
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Active {roleName}
              </span>
            </div>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(17rem,0.9fr)]">

          {/* Personal Information */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Personal Information
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Your personal and contact details.
                </p>
              </div>

              <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600 sm:flex">
                <UserRound size={21} />
              </div>
            </div>

            {editing ? (
              <form onSubmit={handleUpdate} className="space-y-5">

                {/* Name */}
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
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                {/* Email */}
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

                {/* Profile image */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Profile photo URL
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    placeholder="https://example.com/photo.jpg"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                {/* Phone */}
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
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {roleName} Bio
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
                    placeholder="Tell us about yourself..."
                    className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-60"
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
                    disabled={saving}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <X size={17} />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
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
                  icon={<UserRound size={19} />}
                  label="Profile Photo"
                  value={profile.image || "Not set"}
                />

                <InfoCard
                  icon={<Phone size={19} />}
                  label="Phone Number"
                  value={profile.phone}
                />

                <InfoCard
                  icon={<FileText size={19} />}
                  label={`${roleName} Bio`}
                  value={profile.bio}
                />
              </div>
            )}
          </div>

          {/* Account Overview */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Store size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Account Overview
                  </h3>

                  <p className="text-xs text-gray-500">
                    Your account details
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <SummaryItem
                  label="Account Type"
                  value={roleName}
                />

                <SummaryItem
                  label="Account Status"
                  value="Active"
                />

                <SummaryItem
                  label="Profile Name"
                  value={profile.name}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-orange-600">
                <ShieldCheck size={23} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                Your {roleName} Account
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {role === "seller"
                  ? "Keep your profile information updated to help buyers know more about you."
                  : "Keep your personal information up to date for your PixelMart account."}
              </p>
            </div>
          </div>
        </div>

        <p className="pb-1 text-center text-xs text-gray-400">
          PixelMart {roleName} Account
        </p>
      </div>
    </div>
  );
}

// Reusable Info Card
function InfoCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value?: string;
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 sm:p-5">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
        {icon}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-semibold leading-6 text-gray-800">
        {value || "Not provided"}
      </p>
    </div>
  );
}

// Reusable Summary Item
function SummaryItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
      <span className="text-sm text-gray-500">
        {label}
      </span>

      <span className="break-all text-right text-sm font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
}