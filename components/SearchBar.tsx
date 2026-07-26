"use client";

import { useState, type FormEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export default function SearchBar({
  onSearch,
  isLoading,
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    onSearch(trimmedQuery);
  }

  function handleClear() {
    setQuery("");
  }

  return (
    <form
      role="search"
      aria-label="Search for a country"
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-4 sm:flex-row"
    >
      <div className="flex-1">
        <label htmlFor="country-search" className="sr-only">
          Country name
        </label>

        <input
          id="country-search"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a country... (e.g. Japan)"
          disabled={isLoading}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 shadow-sm placeholder:text-slate-400 transition focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/30 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !query.trim()}
        className="flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Searching...
          </>
        ) : (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path
                fillRule="evenodd"
                d="M9 3.5a5.5 5.5 0 1 0 3.61 9.65l3.87 3.87a.75.75 0 1 0 1.06-1.06l-3.87-3.87A5.5 5.5 0 0 0 9 3.5ZM5 9a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z"
                clipRule="evenodd"
              />
            </svg>

            Search
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleClear}
        disabled={isLoading || !query}
        className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Clear
      </button>
    </form>
  );
}