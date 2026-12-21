
import Link from "next/link";

const Navbar = () => {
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

          <Link href="/explore-products" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Explore Products
          </Link>

          <Link href="/become-seller" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Become a Seller
          </Link>
        </div>

        {/* Authentication Links */}
        <div className="flex items-center gap-3">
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
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
