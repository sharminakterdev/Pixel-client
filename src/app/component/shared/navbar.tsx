

"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, LogOut, ShoppingBag } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = (user as typeof user & { role?: string })?.role;

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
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
    <header className="sticky top-0 z-50 w-full border-b border-orange-100 bg-white/95 shadow-[0_4px_20px_-16px_rgba(124,45,18,0.35)] backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8 lg:py-4"
      >
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-200 transition group-hover:-rotate-3 group-hover:bg-orange-600">
            <ShoppingBag size={21} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Pixel<span className="text-orange-500">Mart</span>
          </span>
        </Link>

        <div className="order-3 flex w-full items-center justify-center gap-1 overflow-x-auto pb-0.5 lg:absolute lg:left-1/2 lg:top-1/2 lg:order-none lg:w-max lg:-translate-x-1/2 lg:-translate-y-1/2">
          <Link href="/" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-orange-50 hover:text-orange-600">
            Home
          </Link>

          <Link
            href="/explore-products"
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-orange-50 hover:text-orange-600"
          >
            Explore Products
          </Link>

          {!isPending && (!user || role === "buyer") && (
            <Link
              href="/become-seller"
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-orange-50 hover:text-orange-600"
            >
              Become a Seller
            </Link>
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          {isPending ? (
            <span className="text-sm font-medium text-slate-500">Loading...</span>
          ) : user ? (
            <>
              <div className="hidden items-center gap-2.5 sm:flex">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-9 w-9 rounded-full border-2 border-orange-100 object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                    {initials || "U"}
                  </div>
                )}

                <div>
                  <p className="max-w-28 truncate text-sm font-semibold text-slate-800">{user.name}</p>
                  <p className="text-xs capitalize text-slate-500">{role || "User"}</p>
                </div>
              </div>

              {dashboardLink && (
                <Link
                  href={dashboardLink}
                  className="inline-flex items-center gap-2 rounded-xl border border-orange-200 px-3 py-2 text-sm font-semibold text-orange-700 transition hover:border-orange-300 hover:bg-orange-50 sm:px-4"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-3 py-2 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition hover:bg-orange-600 sm:px-4"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-2 py-2 text-sm font-semibold text-slate-700 transition hover:text-orange-600 sm:px-3"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-orange-500 px-3 py-2 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition hover:bg-orange-600 sm:px-5 sm:py-2.5"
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
