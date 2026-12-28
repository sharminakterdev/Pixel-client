import {
  BadgeCheck,
  Download,
  LineChart,
  ShieldCheck,
  Store,
  Zap,
} from "lucide-react";
import Reveal from "../shared/reveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Secure purchases",
    description:
      "Payments are processed through a certified gateway and verified by our server before any order is marked paid.",
    accent: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Download,
    title: "Instant downloads",
    description:
      "Files stay private until payment clears, then unlock immediately in your buyer dashboard — no waiting, no email chasing.",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    icon: Store,
    title: "Creator-friendly selling",
    description:
      "Publish once, reach every buyer on the marketplace. Keep 90% of each sale while we handle checkout and delivery.",
    accent: "bg-violet-50 text-violet-600",
  },
  {
    icon: LineChart,
    title: "Transparent information",
    description:
      "Real ratings, honest reviews, clear file types and sizes — you always know exactly what you are buying.",
    accent: "bg-orange-50 text-orange-600",
  },
  {
    icon: BadgeCheck,
    title: "Reviewed catalogue",
    description:
      "Every listing is approved by a human moderator before it goes live, so the catalogue stays clean and trustworthy.",
    accent: "bg-amber-50 text-amber-600",
  },
  {
    icon: Zap,
    title: "Built for speed",
    description:
      "Search, filters and recommendations run on the server, returning exactly the assets you asked for in one request.",
    accent: "bg-cyan-50 text-cyan-600",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="bg-slate-950 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-orange-400">
            Why PixelMart
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Why choose PixelMart
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-400">
            A marketplace engineered around the two things that matter:
            buyers getting what they paid for, and creators getting paid fairly.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Reveal key={reason.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-orange-500/40 hover:bg-slate-900">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${reason.accent}`}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
