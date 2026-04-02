export const CURRENCIES = [
  "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "INR", "MXN",
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number];

export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
}

export interface RatesApiResponse {
  success: boolean;
  data?: ExchangeRates;
  error?: string;
}

export interface ConversionResult {
  amount: number;
  from: CurrencyCode;
  to: CurrencyCode;
  result: number;
  rate: number;
  timestamp: number;
}

export interface HistoryEntry extends ConversionResult {
  id: string;
}
