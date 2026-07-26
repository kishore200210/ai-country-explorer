// ---- Raw shapes returned by REST Countries v5 ----
// Reference: https://restcountries.com/docs/countries#field-reference
//
// These interfaces model only the fields we request via `response_fields`
// in app/api/countries/route.ts. They intentionally don't cover the full
// 90+ field catalog the API can return.

export interface RawCountryNames {
  common: string;
  official: string;
}

export interface RawCountryCapitalAttributes {
  primary?: boolean;
  constitutional?: boolean;
  administrative?: boolean;
  executive?: boolean;
  legislative?: boolean;
  judicial?: boolean;
}

export interface RawCountryCapital {
  name: string;
  attributes?: RawCountryCapitalAttributes;
}

export interface RawCountryFlag {
  url_svg?: string;
  url_png?: string;
  description?: string;
}

export interface RawCountryCurrency {
  name: string;
  symbol?: string;
}

export interface RawCountryLanguage {
  name: string;
}

// A single country object as returned inside `data.objects`
export interface RawCountryV5 {
  names: RawCountryNames;
  capitals?: RawCountryCapital[];
  region: string;
  population?: number;
  flag: RawCountryFlag;
  currencies?: Record<string, RawCountryCurrency>;
  languages?: RawCountryLanguage[];
}

export interface RestCountriesV5Meta {
  total: number;
  count: number;
  limit: number;
  offset: number;
  more: boolean;
  request_id?: string;
}

// Successful envelope: GET /countries/v5/name?q=...
export interface RestCountriesV5Response {
  data: {
    objects: RawCountryV5[];
    meta: RestCountriesV5Meta;
  };
}

export interface RestCountriesV5Error {
  message: string;
}

// Error envelope, per REST Countries' JSON:API-style error format
export interface RestCountriesV5ErrorResponse {
  errors: RestCountriesV5Error[];
}

// ---- Clean shape our components and API route consume ----
export interface Country {
  name: string;
  officialName: string;
  capital: string;
  region: string;
  population: number;
  flagUrl: string;
  flagAlt: string;
  currencies: string[];
  languages: string[];
}