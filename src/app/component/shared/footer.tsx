
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white">
              Pixel<span className="text-blue-500">Mart</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Discover, create and sell premium digital products.
              A marketplace connecting creative minds with
              quality digital resources.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link href="/explore-products" className="hover:text-blue-400">Explore Products</Link></li>
              <li><Link href="/become-seller" className="hover:text-blue-400">Become a Seller</Link></li>
              <li><Link href="/about" className="hover:text-blue-400">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-blue-400">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-400">Terms & Conditions</Link></li>
              <li><Link href="/login" className="hover:text-blue-400">Login</Link></li>
              <li><Link href="/register" className="hover:text-blue-400">Register</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact Us
            </h3>

            <p className="text-sm text-gray-400">
              Have questions? Get in touch with our team.
            </p>

            <a
              href="mailto:hello@pixelmart.com"
              className="mt-4 inline-block text-sm text-blue-400 hover:text-blue-300"
            >
              hello@pixelmart.com
            </a>

            <div className="mt-6">
              <h4 className="mb-3 font-semibold text-white">
                Follow Us
              </h4>

              <div className="flex gap-4 text-sm">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
                  Facebook
                </a>

                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
                  Instagram
                </a>

                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
                  X
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} PixelMart. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
