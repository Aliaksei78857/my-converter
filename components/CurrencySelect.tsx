"use client";

import { CURRENCIES, CurrencyCode } from "@/types";

interface CurrencySelectProps {
  value: CurrencyCode;
  label: string;
  onChange: (value: CurrencyCode) => void;
}

export default function CurrencySelect({ value, label, onChange }: CurrencySelectProps) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as CurrencyCode)}
      className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-300"
    >
      {CURRENCIES.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
