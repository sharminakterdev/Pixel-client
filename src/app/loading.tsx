export default function Loading() {
  return (
    <main
      role="status"
      aria-label="Loading PixelMart"
      className="min-h-[65vh] bg-slate-50 px-5 py-16"
    >
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="h-4 w-32 rounded-full bg-orange-100" />
        <div className="mt-5 h-10 max-w-md rounded-xl bg-slate-200" />
        <div className="mt-3 h-4 max-w-xl rounded-full bg-slate-100" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div className="aspect-[4/3] rounded-xl bg-slate-100" />
              <div className="mt-4 h-5 w-3/4 rounded-full bg-slate-100" />
              <div className="mt-3 h-4 w-1/2 rounded-full bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
