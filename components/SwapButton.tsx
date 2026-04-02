"use client";

interface SwapButtonProps {
  onClick: () => void;
}

export default function SwapButton({ onClick }: SwapButtonProps) {
  return (
    <button
      aria-label="Swap currencies"
      onClick={onClick}
      className="rounded-full bg-indigo-100 p-2 text-indigo-600 transition hover:bg-indigo-200 active:scale-95"
    >
      ⇄
    </button>
  );
}
