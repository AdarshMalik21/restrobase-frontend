"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-6">
      <h2 className="text-2xl font-bold text-stone-900">
        Something went wrong
      </h2>
      <p className="text-stone-500 text-sm text-center max-w-md">
        {error.message}
      </p>
      <button
        onClick={reset}
        className="bg-orange-600 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-orange-700 transition-colors"
      >
        Try again
      </button>
    </main>
  );
}