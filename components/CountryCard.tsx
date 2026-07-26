import Image from "next/image";
import type { Country } from "@/types/country";

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-md transition-all duration-300 hover:shadow-lg">
      <div className="flex items-center gap-5">
        <Image
          src={country.flagUrl}
          alt={country.flagAlt}
          width={96}
          height={64}
          className="rounded-lg border border-slate-200 object-cover shadow"
        />

        <div>
          <h2 className="text-3xl font-bold text-slate-900">
            {country.name}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {country.officialName}
          </p>
        </div>
      </div>

      <div className="my-6 h-px bg-slate-200" />

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            🏛 Capital
          </dt>

          <dd className="mt-2 text-lg font-medium text-slate-900">
            {country.capital}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            🌍 Region
          </dt>

          <dd className="mt-2 text-lg font-medium text-slate-900">
            {country.region}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            👥 Population
          </dt>

          <dd className="mt-2 text-lg font-medium text-slate-900">
            {country.population.toLocaleString()}
          </dd>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            💰 Currency
          </dt>

          <dd className="mt-2 text-lg font-medium text-slate-900">
            {country.currencies.length
              ? country.currencies.join(", ")
              : "N/A"}
          </dd>
        </div>

        <div className="sm:col-span-2 rounded-xl bg-slate-50 p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            🗣 Languages
          </dt>

          <dd className="mt-2 text-lg font-medium text-slate-900">
            {country.languages.length
              ? country.languages.join(", ")
              : "N/A"}
          </dd>
        </div>
      </dl>
    </section>
  );
}