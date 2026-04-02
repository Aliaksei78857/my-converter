"use client";

interface ErrorMessageProps {
  message: string | null;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;
  return (
    <div className="mt-3 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600" role="alert">
      {message}
    </div>
  );
}
