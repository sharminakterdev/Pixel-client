
import Link from "next/link";
import { Camera, Mail, Share2, ShoppingBag } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-11 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-12">
          <div>
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-950/40 transition group-hover:bg-orange-400">
                <ShoppingBag size={20} strokeWidth={2.2} />
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Pixel<span className="text-orange-400">Mart</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Discover, create, and sell premium digital products. A marketplace connecting creative minds with quality digital resources.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              Quick links
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="/" className="transition hover:text-orange-300">Home</Link></li>
              <li><Link href="/explore-products" className="transition hover:text-orange-300">Explore Products</Link></li>
              <li><Link href="/become-seller" className="transition hover:text-orange-300">Become a Seller</Link></li>
              <li><Link href="/about" className="transition hover:text-orange-300">About Us</Link></li>
              <li><Link href="/contact" className="transition hover:text-orange-300">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              Support
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="/privacy-policy" className="transition hover:text-orange-300">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition hover:text-orange-300">Terms &amp; Conditions</Link></li>
              <li><Link href="/login" className="transition hover:text-orange-300">Login</Link></li>
              <li><Link href="/register" className="transition hover:text-orange-300">Register</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              Contact us
            </h3>
            <p className="text-sm leading-6 text-slate-400">
              Have questions? Get in touch with our team.
            </p>
            <a
              href="mailto:hello@pixelmart.com"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-orange-300 transition hover:text-orange-200"
            >
              <Mail size={16} />
              hello@pixelmart.com
            </a>

            <div className="mt-7">
              <h4 className="mb-3 text-sm font-semibold text-white">
                Follow us
              </h4>
              <div className="flex gap-2.5">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-orange-400/50 hover:bg-orange-400/10 hover:text-orange-300">
                  <Share2 size={17} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-orange-400/50 hover:bg-orange-400/10 hover:text-orange-300">
                  <Camera size={17} />
                </a>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-orange-400/50 hover:bg-orange-400/10 hover:text-orange-300">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 PixelMart. All rights reserved.</p>
          <p>Made for creators, built for discovery.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
