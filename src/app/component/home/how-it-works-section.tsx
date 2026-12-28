import { CreditCard, Search, UserRound, Wallet } from "lucide-react";
import Reveal from "../shared/reveal";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Discover",
    description:
      "Search by name, creator, software or asset type, then narrow results with category, price, rating and file-type filters.",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Purchase",
    description:
      "Buy the asset you need, review its price and discount, then pay through the secure gateway. Orders confirm automatically.",
  },
  {
    step: "03",
    icon: Wallet,
    title: "Download",
    description:
      "Grab your file straight from the order page. It stays in your buyer dashboard so you can re-download any time.",
  },
  {
    step: "04",
    icon: UserRound,
    title: "Sell",
    description:
      "Apply to become a seller, publish a product, and keep 90% of every approved sale you make on the marketplace.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="bg-slate-50 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-orange-600">
            How it works
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            From search to download in four steps
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            No subscriptions and no surprises — buy the asset you need and
            download it immediately.
          </p>
        </Reveal>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.step} delay={index * 0.07}>
                <li className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold text-orange-500">
                      {item.step}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorksSection;
