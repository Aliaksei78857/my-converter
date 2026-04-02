"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CurrencyCode, ExchangeRates, HistoryEntry, RatesApiResponse } from "@/types";
import { convertCurrency, validateAmount } from "@/utils/currency";
import { addHistory, clearHistory, getHistory } from "@/utils/storage";
import AmountInput from "@/components/AmountInput";
import CurrencySelect from "@/components/CurrencySelect";
import SwapButton from "@/components/SwapButton";
import ConversionResult from "@/components/ConversionResult";
import ConversionHistory from "@/components/ConversionHistory";
import ErrorMessage from "@/components/ErrorMessage";

function readUrlParams(): { amount: string; from: CurrencyCode; to: CurrencyCode } {
  if (typeof window === "undefined") return { amount: "1", from: "USD", to: "EUR" };
  const p = new URLSearchParams(window.location.search);
  return {
    amount: p.get("amount") || "1",
    from: (p.get("from") as CurrencyCode) || "USD",
    to: (p.get("to") as CurrencyCode) || "EUR",
  };
}

export default function Home() {
  const initial = useRef(readUrlParams());
  const [amount, setAmount] = useState(initial.current.amount);
  const [from, setFrom] = useState<CurrencyCode>(initial.current.from);
  const [to, setTo] = useState<CurrencyCode>(initial.current.to);
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [result, setResult] = useState(0);
  const [rate, setRate] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [inputError, setInputError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Fetch rates on mount
  useEffect(() => {
    setHistory(getHistory());
    (async () => {
      try {
        const res = await fetch("/api/rates");
        const json: RatesApiResponse = await res.json();
        if (json.success && json.data) {
          setRates(json.data);
        } else {
          setError(json.error || "Failed to load exchange rates");
        }
      } catch {
        setError("Unable to connect to exchange rate service");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Auto-convert whenever inputs or rates change
  const convert = useCallback(() => {
    const validationError = validateAmount(amount);
    setInputError(validationError);
    if (validationError || !rates) {
      setResult(0);
      return;
    }
    const num = Number(amount);
    const { result: r, rate: rt } = convertCurrency(num, from, to, rates);
    setResult(r);
    setRate(rt);

    // Update URL
    const url = new URL(window.location.href);
    url.searchParams.set("amount", amount);
    url.searchParams.set("from", from);
    url.searchParams.set("to", to);
    window.history.replaceState(null, "", url.toString());

    // Save to history
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      amount: num,
      from,
      to,
      result: r,
      rate: rt,
      timestamp: Date.now(),
    };
    setHistory(addHistory(entry));
  }, [amount, from, to, rates]);

  useEffect(() => {
    if (rates) convert();
  }, [rates, convert]);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleReload = (entry: HistoryEntry) => {
    setAmount(String(entry.amount));
    setFrom(entry.from);
    setTo(entry.to);
  };

  const handleClear = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-12">
      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h1 className="mb-6 text-center text-2xl font-bold text-indigo-700">💱 Currency Converter</h1>

        {/* Converter row */}
        <div className="flex flex-wrap items-start gap-2">
          <AmountInput value={amount} error={inputError} onChange={setAmount} />
          <CurrencySelect value={from} label="From currency" onChange={setFrom} />
          <SwapButton onClick={handleSwap} />
          <CurrencySelect value={to} label="To currency" onChange={setTo} />
        </div>

        <ErrorMessage message={error} />
        <ConversionResult amount={Number(amount)} from={from} to={to} result={result} rate={rate} loading={loading} />
        <ConversionHistory history={history} onReload={handleReload} onClear={handleClear} />
      </div>
    </main>
  );
}
