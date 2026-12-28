import { ChevronDown, Search } from "lucide-react";

interface ProductSearchProps {
  action?: string;
  assetCategories?: { label: string; value: string }[];
  defaultValue?: string;
  hiddenFields?: Record<string, string>;
  placeholder?: string;
}

export default function ProductSearch({
  action = "/explore-products",
  assetCategories,
  defaultValue = "",
  hiddenFields = {},
  placeholder = "Search templates, UI kits, code packages, or creators...",
}: ProductSearchProps) {
  return (
    <form
      action={action}
      method="GET"
      role="search"
      className="flex w-full flex-col gap-2 rounded-[1.35rem] border border-orange-200 bg-white p-2 shadow-xl shadow-orange-950/10 transition duration-200 focus-within:border-orange-300 focus-within:ring-4 focus-within:ring-orange-100 sm:flex-row sm:items-center"
    >
      {Object.entries(hiddenFields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <label className="sr-only" htmlFor="product-search">
        Search digital products
      </label>
      <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
        <Search aria-hidden="true" className="size-5 shrink-0 text-slate-400" />
        <input
          id="product-search"
          type="search"
          name="search"
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
        />
      </div>
      {assetCategories && (
        <label className="relative flex items-center border-t border-orange-100 px-3 sm:border-l sm:border-t-0">
          <span className="sr-only">Filter by asset category</span>
          <select
            name="category"
            defaultValue=""
            className="w-full appearance-none bg-transparent py-3 pr-7 text-sm font-medium text-orange-800 outline-none sm:w-32"
          >
            <option value="">All Assets</option>
            {assetCategories.map(({ label, value }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 size-4 text-orange-700" />
        </label>
      )}
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-[1.05rem] bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-900/15 transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
      >
        Search
        <Search aria-hidden="true" className="size-4" />
      </button>
    </form>
  );
}
