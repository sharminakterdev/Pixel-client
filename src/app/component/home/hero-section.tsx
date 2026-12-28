import Link from "next/link";
import {
  ArrowRight,
  Box,
  FileCode2,
  Image as ImageIcon,
  Layers3,
  Sparkles,
  Type,
} from "lucide-react";
import ProductSearch from "../shared/product-search";
import Reveal from "../shared/reveal";

const assetCategories = [
  { label: "Templates", value: "Templates", icon: Layers3, color: "bg-violet-100 text-violet-700" },
  { label: "UI Kits", value: "UI Kits", icon: Box, color: "bg-blue-100 text-blue-700" },
  { label: "Graphics", value: "Graphics", icon: ImageIcon, color: "bg-orange-100 text-orange-700" },
  { label: "Fonts", value: "Fonts", icon: Type, color: "bg-emerald-100 text-emerald-700" },
];

const HeroSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#fffdf9]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0, transparent 38px, rgba(226, 218, 204, 0.26) 39px, transparent 40px)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-22rem] size-[42rem] -translate-x-1/2 rounded-full bg-orange-100/45 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 pb-16 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-20 lg:pt-24">
        <Reveal y={16}>
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-2 text-xs font-semibold text-orange-800 shadow-sm sm:text-sm">
          <Sparkles aria-hidden="true" className="size-4 text-orange-600" />
          <span className="size-2 rounded-full bg-orange-500" />
          Creator-made digital goods, ready to use
        </div>
        </Reveal>

        <Reveal delay={0.08}>
        <h1 className="mt-7 max-w-5xl text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">
          Build faster with{" "}
          <span className="relative inline-block whitespace-nowrap text-orange-600">
            ready-to-ship
            <span aria-hidden="true" className="absolute -bottom-1 left-0 h-1 w-full -rotate-1 rounded-full bg-orange-300 sm:-bottom-2 sm:h-1.5" />
          </span>
          <br className="hidden sm:block" /> digital goods
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          From production-ready templates and design systems to icon packs,
          fonts, and creative tools—discover work by independent makers, ready
          for your next big idea.
        </p>

        <div className="mt-9 w-full max-w-4xl">
          <ProductSearch
            assetCategories={assetCategories}
            placeholder="Search templates, UI kits, code packages, or creators..."
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            Explore assets
          </span>
          {assetCategories.map(({ label, value, icon: Icon, color }) => (
            <Link
              key={value}
              href={`/explore-products?category=${encodeURIComponent(value)}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:text-orange-700 hover:shadow-md"
            >
              <span className={`flex size-7 items-center justify-center rounded-full ${color}`}>
                <Icon aria-hidden="true" className="size-3.5" />
              </span>
              {label}
            </Link>
          ))}
        </div>

        <Link
          href="/explore-products"
          className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-slate-800 underline decoration-orange-300 decoration-2 underline-offset-4 transition hover:text-orange-700"
        >
          Explore all products
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        </Reveal>

        <div className="mt-12 flex w-full max-w-4xl items-center gap-3 text-left sm:mt-16">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
          <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
            <FileCode2 aria-hidden="true" className="size-4 text-orange-500" />
            Thoughtfully made assets from independent creators
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
