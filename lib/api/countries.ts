import type { Country } from "@/types/country";

interface ApiErrorResponse {
  error: string;
}

export async function getCountryByName(name: string): Promise<Country> {
  const trimmedName = name.trim();

  if (!trimmedName) {
    throw new Error("Please enter a country name to search.");
  }

  const url = `/api/countries?name=${encodeURIComponent(trimmedName)}`;

  let response: Response;

  try {
    response = await fetch(url);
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
      typeof body === "object" && body !== null && "error" in body
        ? (body as ApiErrorResponse).error
        : "Something went wrong while fetching country data.";

    throw new Error(message);
  }

  return body as Country;
}