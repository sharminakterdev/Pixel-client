
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import {
  Search,
  Tags,
  RefreshCw,
  Plus,
  CheckCircle,
  Ban,
  Pencil,
  Save,
  X,
  Loader2,
} from "lucide-react";

interface Category {
  _id: string;
  name: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/api/admin/categories`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch categories");
      }

      setCategories(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    queueMicrotask(fetchCategories);
  }, []);

  const createCategory = async (event: React.FormEvent) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;

    try {
      setCreating(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/api/admin/categories`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to create category");
      }

      setNewName("");
      await fetchCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setCreating(false);
    }
  };

  const renameCategory = async (categoryId: string) => {
    const name = editingName.trim();
    if (!name) return;

    try {
      setUpdatingId(categoryId);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/admin/categories/${categoryId}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to rename category");
      }

      setCategories((previous) =>
        previous.map((category) =>
          category._id === categoryId ? { ...category, name: result.data.name } : category
        )
      );
      setEditingId(null);
      setEditingName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  };

  const toggleCategoryStatus = async (category: Category) => {
    try {
      setUpdatingId(category._id);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/admin/categories/${category._id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: !category.isActive }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update category");
      }

      setCategories((previous) =>
        previous.map((item) =>
          item._id === category._id
            ? { ...item, isActive: result.data.isActive }
            : item
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = categories.filter((category) => category.isActive).length;
  const inactiveCount = categories.length - activeCount;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Category Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create and manage the product categories sellers can choose from.
          Deactivated categories stay visible here but are hidden from sellers.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Categories</p>
            <Tags className="text-orange-500" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {categories.length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Active Categories</p>
          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Inactive Categories</p>
          <h2 className="mt-3 text-3xl font-bold text-red-600">
            {inactiveCount}
          </h2>
        </div>
      </div>

      {/* Create category */}
      <form
        onSubmit={createCategory}
        className="flex flex-col gap-3 rounded-xl border bg-white p-5 sm:flex-row"
      >
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="New category name (e.g. Templates)"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            maxLength={60}
            className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-4 pr-4 text-sm outline-none focus:border-orange-500"
          />
        </div>
        <button
          type="submit"
          disabled={creating || !newName.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {creating ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Plus size={16} />
          )}
          Add Category
        </button>
      </form>

      {/* Search and Refresh */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <button
          onClick={fetchCategories}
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

      {/* Categories table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            No categories found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Created</th>
                  <th className="px-5 py-4 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCategories.map((category) => {
                  const isUpdating = updatingId === category._id;
                  const isEditing = editingId === category._id;

                  return (
                    <tr key={category._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              aria-label={`Rename ${category.name}`}
                              value={editingName}
                              onChange={(event) =>
                                setEditingName(event.target.value)
                              }
                              maxLength={60}
                              className="rounded-lg border border-gray-200 px-2 py-1.5 text-sm outline-none focus:border-orange-500"
                              autoFocus
                            />
                            <button
                              onClick={() => renameCategory(category._id)}
                              disabled={isUpdating || !editingName.trim()}
                              aria-label="Save category name"
                              className="rounded-lg bg-green-600 p-1.5 text-white transition hover:bg-green-700 disabled:opacity-50"
                            >
                              <Save size={14} />
                            </button>
                            <button
                              onClick={() => {
                                setEditingId(null);
                                setEditingName("");
                              }}
                              aria-label="Cancel rename"
                              className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition hover:bg-gray-100"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ) : (
                          category.name
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            category.isActive
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {category.createdAt
                          ? new Date(category.createdAt).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditingId(category._id);
                              setEditingName(category.name);
                            }}
                            disabled={isUpdating || isEditing}
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Pencil size={15} />
                            Rename
                          </button>

                          <button
                            onClick={() => toggleCategoryStatus(category)}
                            disabled={isUpdating}
                            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                              category.isActive
                                ? "bg-red-50 text-red-700 hover:bg-red-100"
                                : "bg-green-50 text-green-700 hover:bg-green-100"
                            }`}
                          >
                            {isUpdating ? (
                              "Updating..."
                            ) : category.isActive ? (
                              <>
                                <Ban size={15} />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <CheckCircle size={15} />
                                Activate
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
    </div>
  );
}
