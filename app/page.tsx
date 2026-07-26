"use client";

import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import ErrorMessage from "@/components/ErrorMessage";
import CountryCard from "@/components/CountryCard";
import TravelSummary from "@/components/TravelSummary";
import Footer from "@/components/Footer";
import { getCountryByName } from "@/lib/api/countries";
import { getTravelSummary } from "@/lib/api/travelSummary";
import type { Country } from "@/types/country";

export default function Home() {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [summary, setSummary] = useState<string | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  async function handleSearch(query: string) {
    setLoading(true);
    setError(null);
    setCountry(null);
    setSummary(null);
    setSummaryError(null);

    try {
      const result = await getCountryByName(query);
      setCountry(result);
      void loadTravelSummary(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  async function loadTravelSummary(fetchedCountry: Country) {
    setSummaryLoading(true);
    setSummaryError(null);

    try {
      const result = await getTravelSummary(fetchedCountry);
      setSummary(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setSummaryError(message);
    } finally {
      setSummaryLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <main className="flex flex-1 flex-col gap-8 py-10 sm:py-14">
        <SearchBar onSearch={handleSearch} isLoading={loading} />

        {loading && <LoadingState />}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && country && (
          <>
            <CountryCard country={country} />
            <TravelSummary
              summary={summary}
              loading={summaryLoading}
              error={summaryError}
            />
          </>
        )}
        {!loading && !error && !country && <EmptyState />}
      </main>
      <Footer />
    </div>
  );
}