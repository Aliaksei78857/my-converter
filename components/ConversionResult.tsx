"use client";

import { CurrencyCode } from "@/types";
import { formatCurrency } from "@/utils/currency";

interface ConversionResultProps {
  amount: number;
  from: CurrencyCode;
  to: CurrencyCode;
  result: number;
  rate: number;
  loading: boolean;
}

export default function ConversionResult({ amount, from, to, result, rate, loading }: ConversionResultProps) {
  if (loading) {
    return (
      <div className="mt-4 animate-pulse rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-400">
        Converting…
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="mt-4 rounded-lg bg-indigo-50 p-4 text-center">
      <p className="text-lg font-semibold text-indigo-700">
        {formatCurrency(amount, from)} = {formatCurrency(result, to)}
      </p>
      <p className="mt-1 text-xs text-gray-500">
        1 {from} = {rate.toFixed(6)} {to}
      </p>
    </div>
  );
}
