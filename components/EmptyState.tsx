export default function EmptyState() {
  return (
    <div className="mx-auto w-full max-w-xl px-4">
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center shadow-sm"
      >
        <span className="text-4xl" aria-hidden="true">
          🌍
        </span>
        <p className="text-base font-medium text-slate-600 sm:text-lg">
          Search any country to explore its details.
        </p>
      </div>
    </div>
  );
}