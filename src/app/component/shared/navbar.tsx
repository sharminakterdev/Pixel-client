

"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = (user as typeof user & { role?: string })?.role;

  const handleLogout = async () => {
    await authClient.signOut();
  };

  const dashboardLink =
    role === "admin" || role === "seller" || role === "buyer"
      ? `/dashboard/${role}`
      : null;

  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Pixel<span className="text-blue-600">Mart</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link
            href="/explore-products"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Explore Products
          </Link>

          {!isPending && role === "buyer" && (
            <Link
              href="/become-seller"
              className="text-sm font-medium text-gray-700 hover:text-blue-600"
            >
              Become a Seller
            </Link>
          )}
        </div>

        {/* Authentication Section */}
        <div className="flex items-center gap-3">
          {isPending ? (
            <span className="text-sm text-gray-500">Loading...</span>
          ) : user ? (
            <>
              {/* User Profile */}
              <div className="flex items-center gap-2">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    {initials || "U"}
                  </div>
                )}

                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-gray-900">
                    {user.name}
                  </p>
                  <p className="text-xs capitalize text-gray-500">
                    {role || "User"}
                  </p>
                </div>
              </div>

              {/* Dashboard */}
              {dashboardLink && (
                <Link
                  href={dashboardLink}
                  className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Dashboard
                </Link>
              )}

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 hover:text-blue-600 sm:block"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
