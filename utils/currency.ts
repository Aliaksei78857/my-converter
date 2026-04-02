import { CurrencyCode, ExchangeRates } from "@/types";

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  rates: ExchangeRates
): { result: number; rate: number } {
  const fromRate = rates.rates[from] ?? 1;
  const toRate = rates.rates[to] ?? 1;
  const rate = toRate / fromRate;
  const result = Math.round(amount * rate * 100) / 100;
  return { result, rate };
}

export function formatCurrency(value: number, currency: CurrencyCode): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function validateAmount(value: string): string | null {
  if (!value.trim()) return "Please enter an amount";
  const num = Number(value);
  if (isNaN(num)) return "Please enter a valid number";
  if (num <= 0) return "Amount must be greater than zero";
  if (num > 999_999_999) return "Amount is too large";
  return null;
}
