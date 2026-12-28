
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import {
  Search,
  Users,
  RefreshCw,
  Ban,
  CheckCircle,
  Eye,
  X,
  Mail,
  UserRound,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "seller" | "buyer";
  status?: "active" | "suspended";
  createdAt?: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [updatingRoleId, setUpdatingRoleId] = useState<string | null>(null);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/admin/users`,
        { credentials: "include" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch users");
      }

      setUsers(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    queueMicrotask(fetchUsers);
  }, []);

  const updateUserStatus = async (
    userId: string,
    status: "active" | "suspended"
  ) => {
    try {
      setUpdatingUserId(userId);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/admin/users/${userId}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update account status");
      }

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user._id === userId ? { ...user, status } : user
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUpdatingUserId(null);
    }
  };

  const updateUserRole = async (
    userId: string,
    role: "admin" | "seller" | "buyer"
  ) => {
    try {
      setUpdatingRoleId(userId);
      setError("");
      const response = await fetch(`${API_BASE_URL}/api/admin/users/${userId}/role`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update user role");
      }
      setUsers((previous) =>
        previous.map((user) => user._id === userId ? { ...user, role } : user)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUpdatingRoleId(null);
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role} ${user.status || "active"}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeUsers = users.filter(
    (user) => (user.status || "active") === "active"
  ).length;

  const suspendedUsers = users.filter(
    (user) => user.status === "suspended"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          User Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage registered users and their account status.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Users</p>
            <Users className="text-orange-500" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {users.length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Active Users</p>
          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {activeUsers}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Suspended Users</p>
          <h2 className="mt-3 text-3xl font-bold text-red-600">
            {suspendedUsers}
          </h2>
        </div>
      </div>

      {/* Search and Refresh */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search by name, email or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">
            Loading users...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            No users found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">User</th>
                  <th className="px-5 py-4 font-semibold">Email</th>
                  <th className="px-5 py-4 font-semibold">Role</th>
                  <th className="px-5 py-4 font-semibold">Account Status</th>
                  <th className="px-5 py-4 font-semibold">Registration Date</th>
                  <th className="px-5 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => {
                  const isSuspended = user.status === "suspended";
                  const isUpdating = updatingUserId === user._id;

                  return (
                    <tr key={user._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {user.name}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {user.email}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          aria-label={`Change role for ${user.name}`}
                          value={user.role}
                          disabled={updatingRoleId === user._id}
                          onChange={(event) => updateUserRole(
                            user._id,
                            event.target.value as User["role"]
                          )}
                          className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-medium capitalize text-blue-700 disabled:opacity-50"
                        >
                          <option value="admin">Admin</option>
                          <option value="seller">Seller</option>
                          <option value="buyer">Buyer</option>
                        </select>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isSuspended
                              ? "bg-red-50 text-red-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {isSuspended ? "Suspended" : "Active"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewingUser(user)}
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-600"
                        >
                          <Eye size={15} />
                          View
                        </button>

                        <button
                          onClick={() =>
                            updateUserStatus(
                              user._id,
                              isSuspended ? "active" : "suspended"
                            )
                          }
                          disabled={isUpdating || user.role === "admin"}
                          className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            isSuspended
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : "bg-red-50 text-red-700 hover:bg-red-100"
                          }`}
                        >
                          {isUpdating ? (
                            "Updating..."
                          ) : isSuspended ? (
                            <>
                              <CheckCircle size={15} />
                              Activate
                            </>
                          ) : (
                            <>
                              <Ban size={15} />
                              Suspend
                            </>
                          )}
                        </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User details dialog */}
      {viewingUser && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${viewingUser.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setViewingUser(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg font-bold text-gray-900">User details</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setViewingUser(null)}
                className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-lg font-bold text-orange-700">
                {viewingUser.name?.charAt(0).toUpperCase() || "?"}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-900">
                  {viewingUser.name}
                </p>
                <p className="truncate text-sm text-gray-500">
                  {viewingUser.email}
                </p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-gray-100 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="flex items-center gap-2 text-gray-500">
                  <UserRound size={15} /> Role
                </dt>
                <dd className="font-medium capitalize text-gray-900">
                  {viewingUser.role}
                </dd>
              </div>

              <div className="flex items-center justify-between py-3">
                <dt className="flex items-center gap-2 text-gray-500">
                  <ShieldCheck size={15} /> Account status
                </dt>
                <dd>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      viewingUser.status === "suspended"
                        ? "bg-red-50 text-red-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {viewingUser.status === "suspended"
                      ? "Suspended"
                      : "Active"}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between py-3">
                <dt className="flex items-center gap-2 text-gray-500">
                  <CalendarDays size={15} /> Registered
                </dt>
                <dd className="font-medium text-gray-900">
                  {viewingUser.createdAt
                    ? new Date(viewingUser.createdAt).toLocaleDateString(
                        "en-GB",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )
                    : "—"}
                </dd>
              </div>

              <div className="flex items-center justify-between py-3">
                <dt className="flex items-center gap-2 text-gray-500">
                  <Mail size={15} /> User ID
                </dt>
                <dd className="font-mono text-xs text-gray-600">
                  {viewingUser._id}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


