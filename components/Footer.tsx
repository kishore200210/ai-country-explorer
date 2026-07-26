export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="mt-auto w-full border-t border-slate-200 bg-white py-6"
    >
      <p className="text-center text-sm text-slate-400">
        © {year} AI Country Explorer — Powered by REST Countries API, Next.js and AI.
      </p>
    </footer>
  );
}