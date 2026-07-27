import { NextRequest, NextResponse } from "next/server";
import type {
  Country,
  RawCountryV5,
  RestCountriesV5ErrorResponse,
  RestCountriesV5Response,
} from "@/types/country";

const REST_COUNTRIES_BASE_URL = "https://api.restcountries.com/countries/v5";

const RESPONSE_FIELDS = [
  "names.common",
  "names.official",
  "capitals",
  "region",
  "population",
  "flag.url_svg",
  "flag.url_png",
  "flag.description",
  "currencies",
  "languages",
].join(",");

function mapRawCountryToCountry(raw: RawCountryV5): Country {
  const primaryCapital =
    raw.capitals?.find((capital) => capital.attributes?.primary)?.name ??
    raw.capitals?.[0]?.name ??
    "N/A";

  const currencies = raw.currencies
    ? Object.values(raw.currencies).map((currency) =>
        currency.symbol
          ? `${currency.name} (${currency.symbol})`
          : currency.name
      )
    : [];

  const languages = raw.languages
    ? raw.languages.map((language) => language.name)
    : [];

  return {
    name: raw.names.common,
    officialName: raw.names.official,
    capital: primaryCapital,
    region: raw.region,
    population: raw.population ?? 0,
    flagUrl: raw.flag.url_svg || raw.flag.url_png || "",
    flagAlt: raw.flag.description || `Flag of ${raw.names.common}`,
    currencies,
    languages,
  };
}

// Prefer an exact (case-insensitive) match on the common name over the
// first substring match the search endpoint happens to return. This
// prevents queries like "India" from resolving to unrelated results
// such as "British Indian Ocean Territory".
function selectBestMatch(
  objects: RawCountryV5[],
  query: string
): RawCountryV5 | undefined {
  const normalizedQuery = query.trim().toLowerCase();

  const exactMatch = objects.find(
    (country) => country.names.common.toLowerCase() === normalizedQuery
  );

  return exactMatch ?? objects[0];
}

export async function GET(request: NextRequest) {

   return NextResponse.json(
      { error: "The country lookup service is temporarily unavailable." },
      { status: 500 }
    );
    
  const name = request.nextUrl.searchParams.get("name")?.trim();

  if (!name) {
    return NextResponse.json(
      { error: "Missing required query parameter: name" },
      { status: 400 }
    );
  }

  const apiKey = process.env.REST_COUNTRIES_API_KEY;

  if (!apiKey) {
    console.error(
      "REST_COUNTRIES_API_KEY is not set in the server environment."
    );
    return NextResponse.json(
      { error: "The country lookup service is temporarily unavailable." },
      { status: 500 }
    );
  }

  const url = `${REST_COUNTRIES_BASE_URL}/name?q=${encodeURIComponent(
    name
  )}&response_fields=${RESPONSE_FIELDS}`;

  let upstreamResponse: Response;

  try {
    upstreamResponse = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      next: { revalidate: 3600 },
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to reach the country database. Check your connection and try again.",
      },
      { status: 502 }
    );
  }

  if (upstreamResponse.status === 401) {
    console.error("REST Countries API rejected the configured API key.");
    return NextResponse.json(
      { error: "The country lookup service is temporarily unavailable." },
      { status: 500 }
    );
  }

  if (upstreamResponse.status === 403) {
    console.error(
      "REST Countries API request was forbidden (quota exceeded or plan restriction)."
    );
    return NextResponse.json(
      { error: "The country lookup service is temporarily unavailable." },
      { status: 503 }
    );
  }

  if (upstreamResponse.status === 429) {
    return NextResponse.json(
      { error: "Too many requests right now. Please try again shortly." },
      { status: 429 }
    );
  }

  if (!upstreamResponse.ok) {
    let message = "Something went wrong while fetching country data.";

    try {
      const errorBody: RestCountriesV5ErrorResponse =
        await upstreamResponse.json();
      message = errorBody.errors?.[0]?.message ?? message;
    } catch {
      // Upstream didn't return valid JSON; fall back to the generic message.
    }

    return NextResponse.json({ error: message }, { status: 502 });
  }

  let payload: RestCountriesV5Response;

  try {
    payload = await upstreamResponse.json();
  } catch {
    return NextResponse.json(
      { error: "Received an invalid response from the country database." },
      { status: 502 }
    );
  }

  const bestMatch = selectBestMatch(payload.data.objects, name);

  if (!bestMatch) {
    return NextResponse.json(
      { error: `No country found matching "${name}".` },
      { status: 404 }
    );
  }

  const country = mapRawCountryToCountry(bestMatch);

  return NextResponse.json(country, { status: 200 });
}