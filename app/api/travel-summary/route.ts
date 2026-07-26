import { NextRequest, NextResponse } from "next/server";

// ---- Request contract: what the client sends us (unchanged) ----
interface TravelSummaryRequestBody {
  name: string;
  capital: string;
  region: string;
  population: number;
  currencies: string[];
  languages: string[];
}

// ---- Shapes returned by the AI provider (Cohere Chat API v2) ----
// Reference: https://docs.cohere.com/reference/chat
interface CohereContentBlock {
  type: string;
  text?: string;
}

interface CohereChatResponse {
  message: {
    role: string;
    content: CohereContentBlock[];
  };
  finish_reason: string;
}

interface CohereErrorResponse {
  message: string;
}

const COHERE_API_URL = "https://api.cohere.com/v2/chat";
const COHERE_MODEL = "command-a-03-2025";

function isValidRequestBody(
  body: unknown
): body is TravelSummaryRequestBody {
  if (typeof body !== "object" || body === null) {
    return false;
  }

  const candidate = body as Record<string, unknown>;

  return (
    typeof candidate.name === "string" &&
    candidate.name.trim().length > 0 &&
    typeof candidate.capital === "string" &&
    typeof candidate.region === "string" &&
    typeof candidate.population === "number" &&
    Array.isArray(candidate.currencies) &&
    Array.isArray(candidate.languages)
  );
}

function buildPrompt(country: TravelSummaryRequestBody): string {
  const currencyList = country.currencies.length
    ? country.currencies.join(", ")
    : "Not specified";
  const languageList = country.languages.length
    ? country.languages.join(", ")
    : "Not specified";

  return [
    `Write a short, friendly travel summary (2-3 sentences) for ${country.name} `,
    `for someone considering visiting. Use these facts naturally, without `,
    `just listing them:\n`,
    `- Capital: ${country.capital}\n`,
    `- Region: ${country.region}\n`,
    `- Population: ${country.population.toLocaleString()}\n`,
    `- Currencies: ${currencyList}\n`,
    `- Languages: ${languageList}\n\n`,
    `Keep the tone warm and inviting, like a knowledgeable friend giving a quick `,
    `recommendation.`,
    `Write exactly 2-3 short sentences (maximum 70 words). Only return the travel summary. Do not include reasoning, explanations, markdown, or extra text.`,
  ].join("");
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  if (!isValidRequestBody(body)) {
    return NextResponse.json(
      {
        error:
          "Request body is missing required country fields (name, capital, region, population, currencies, languages).",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.COHERE_API_KEY;

  if (!apiKey) {
    console.error("COHERE_API_KEY is not set in the server environment.");
    return NextResponse.json(
      { error: "The travel summary service is temporarily unavailable." },
      { status: 500 }
    );
  }

  let upstreamResponse: Response;

  try {
    upstreamResponse = await fetch(COHERE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: COHERE_MODEL,
        stream: false,
        max_tokens: 600,
        messages: [
          {
            role: "user",
            content: buildPrompt(body),
          },
        ],
      }),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to reach the AI service. Check your connection and try again.",
      },
      { status: 502 }
    );
  }

  if (upstreamResponse.status === 401 || upstreamResponse.status === 498) {
    console.error("Cohere API rejected the configured API key.");
    return NextResponse.json(
      { error: "The travel summary service is temporarily unavailable." },
      { status: 500 }
    );
  }

  if (upstreamResponse.status === 429) {
    return NextResponse.json(
      { error: "Too many requests right now. Please try again shortly." },
      { status: 429 }
    );
  }

  if (!upstreamResponse.ok) {
    let message = "Something went wrong while generating the travel summary.";

    try {
      const errorBody: CohereErrorResponse = await upstreamResponse.json();
      message = errorBody.message ?? message;
    } catch {
      // Upstream didn't return valid JSON; fall back to the generic message.
    }

    console.error("Cohere API error:", message);
    return NextResponse.json(
      { error: "Something went wrong while generating the travel summary." },
      { status: 502 }
    );
  }

  let payload: CohereChatResponse;

  try {
    payload = await upstreamResponse.json();
    console.log("========== COHERE RESPONSE ==========");
    console.log(JSON.stringify(payload, null, 2));
    console.log("====================================");
  } catch {
    return NextResponse.json(
      { error: "Received an invalid response from the AI service." },
      { status: 502 }
    );
  }

  const summary = payload.message?.content
    ?.filter((block) => block.type === "text" && block.text)
    .map((block) => block.text)
    .join(" ")
    .trim();

  if (!summary) {
    return NextResponse.json(
      { error: "The AI service returned an empty summary." },
      { status: 502 }
    );
  }

  return NextResponse.json({ summary }, { status: 200 });
}