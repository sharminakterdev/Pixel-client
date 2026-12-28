export default function ProductDetailsLoading() {
  return (
    <main
      role="status"
      aria-label="Loading product details"
      className="min-h-screen bg-gray-50 px-4 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="mb-6 h-5 w-48 rounded bg-gray-200" />
        <div className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white md:grid-cols-2">
          <div className="min-h-[280px] bg-gray-200 sm:min-h-[420px]" />
          <div className="space-y-5 p-6 sm:p-8">
            <div className="h-6 w-24 rounded bg-gray-200" />
            <div className="h-9 w-3/4 rounded bg-gray-200" />
            <div className="h-24 rounded bg-gray-100" />
            <div className="h-9 w-40 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    </main>
  );
}
