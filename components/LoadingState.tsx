export default function LoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex w-full max-w-xl flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm"
    >
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-teal-800"
        aria-hidden="true"
      />
      <p className="text-sm text-slate-500">Searching for country…</p>
    </div>
  );
}