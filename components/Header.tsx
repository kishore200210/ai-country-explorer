export default function Header() {
  return (
    <header
      role="banner"
      className="w-full border-b border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-4 py-8 text-center sm:py-10">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-800 text-2xl shadow-sm sm:h-16 sm:w-16"
          aria-hidden="true"
        >
          🌍
        </div>
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          AI Country Explorer
        </h1>
        <p className="max-w-md text-sm text-slate-500 sm:text-base">
          Explore countries around the world with live data and AI-powered travel
          insights.
        </p>
      </div>
    </header>
  );
}