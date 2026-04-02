"use client";

import { useState } from "react";
import { HistoryEntry } from "@/types";
import { formatCurrency } from "@/utils/currency";

interface ConversionHistoryProps {
  history: HistoryEntry[];
  onReload: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export default function ConversionHistory({ history, onReload, onClear }: ConversionHistoryProps) {
  const [visible, setVisible] = useState(false);

  if (!history.length) return null;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-600">History</h2>
        <div className="flex gap-2">
          <button onClick={() => setVisible((v) => !v)} className="text-xs text-indigo-600 hover:underline">
            {visible ? "Hide" : "Show"}
          </button>
          <button onClick={onClear} className="text-xs text-red-500 hover:underline">
            Clear
          </button>
        </div>
      </div>
      {visible && (
        <ul className="mt-2 space-y-1">
          {history.map((entry) => (
            <li key={entry.id}>
              <button
                onClick={() => onReload(entry)}
                className="w-full rounded-md bg-gray-50 px-3 py-2 text-left text-xs text-gray-700 transition hover:bg-gray-100"
              >
                {formatCurrency(entry.amount, entry.from)} → {formatCurrency(entry.result, entry.to)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
