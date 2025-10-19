import React, { useEffect, useState } from "react";

export default function RandomQuoteGenerator() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");
  const [isPaused, setIsPaused] = useState(false);

  const fetchQuote = async () => {
    try {
      const res = await fetch("https://api.breakingbadquotes.xyz/v1/quotes");
      if (!res.ok) throw new Error("Failed to fetch quote");
      const data = await res.json();
      setQuote(data[0].quote);
      setAuthor(data[0].author);
      setError("");
    } catch (err) {
      console.error("Error fetching quote:", err);
      setError("⚠️ Could not fetch quote. Please try again later.");
    }
  };

  useEffect(() => {
    fetchQuote();
    const interval = setInterval(() => {
      if (!isPaused) fetchQuote();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-200 to-teal-300 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">🎬 Random Quote Generator</h1>
      {error ? (
        <p className="text-red-500 mb-4">{error}</p>
      ) : (
        <div className="max-w-lg text-center bg-white shadow-md p-6 rounded-2xl">
          <p className="text-xl italic mb-3 transition-all duration-500">
            "{quote}"
          </p>
          <p className="text-gray-600 font-semibold">- {author}</p>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <button
          onClick={fetchQuote}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          Next Quote
        </button>
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition"
        >
          {isPaused ? "Resume" : "Pause"}
        </button>
      </div>

      <p className="mt-5 text-sm text-gray-500">
        Source: breakingbadquotes.xyz
      </p>
    </div>
  );
}
