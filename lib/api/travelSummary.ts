import type { Country } from "@/types/country";

interface ApiErrorResponse {
  error: string;
}

interface TravelSummaryResponse {
  summary: string;
}

export async function getTravelSummary(
  country: Country
): Promise<string> {
  let response: Response;

  try {
    response = await fetch("/api/travel-summary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: country.name,
        capital: country.capital,
        region: country.region,
        population: country.population,
        currencies: country.currencies,
        languages: country.languages,
      }),
    });
  } catch {
    throw new Error(
      "Unable to reach the server. Check your connection and try again."
    );
  }

  let body: unknown;

  try {
    body = await response.json();
  } catch {
    throw new Error("Received an invalid response from the server.");
  }

  if (!response.ok) {
    const message =
      typeof body === "object" &&
      body !== null &&
      "error" in body
        ? (body as ApiErrorResponse).error
        : "Something went wrong while generating the travel summary.";

    throw new Error(message);
  }

  return (body as TravelSummaryResponse).summary;
}