"use client";

interface AmountInputProps {
  value: string;
  error: string | null;
  onChange: (value: string) => void;
}

export default function AmountInput({ value, error, onChange }: AmountInputProps) {
  return (
    <div className="flex flex-col min-w-[140px]">
      <input
        type="text"
        inputMode="decimal"
        aria-label="Amount"
        placeholder="Amount"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition
          ${error ? "border-red-400 focus:ring-red-300" : "border-gray-300 focus:ring-indigo-300"}
          focus:ring-2`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
