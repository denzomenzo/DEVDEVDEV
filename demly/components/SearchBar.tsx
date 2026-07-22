"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [origin, setOrigin] = useState("LON");
  const [destination, setDestination] = useState("NYC");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [tripType, setTripType] = useState<"return" | "oneway">("return");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      origin,
      destination,
      depart: departDate,
      ...(tripType === "return" && returnDate ? { return: returnDate } : {}),
    });
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="flex gap-2 mb-3 text-sm font-medium">
        {(["return", "oneway"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTripType(t)}
            className={`px-3 py-1.5 rounded-block border ${
              tripType === t
                ? "bg-demly-blue text-white border-demly-blue"
                : "bg-white text-demly-blueDeep border-demly-line"
            }`}
          >
            {t === "return" ? "Round trip" : "One way"}
          </button>
        ))}
      </div>

      <div
        className={`flex flex-col sm:flex-row items-stretch rounded-block overflow-hidden shadow-lg ${
          compact ? "text-sm" : "text-base"
        }`}
      >
        <div className="tile-field flex-1 flex flex-col justify-center px-4 py-3">
          <label className="text-[11px] uppercase tracking-wide text-white/70">From</label>
          <input
            value={origin}
            onChange={(e) => setOrigin(e.target.value.toUpperCase())}
            maxLength={3}
            className="bg-transparent text-white font-semibold placeholder-white/50 outline-none w-full"
            placeholder="LON"
          />
        </div>
        <div className="tile-divider hidden sm:block" />

        <div className="tile-field flex-1 flex flex-col justify-center px-4 py-3">
          <label className="text-[11px] uppercase tracking-wide text-white/70">To</label>
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value.toUpperCase())}
            maxLength={3}
            className="bg-transparent text-white font-semibold placeholder-white/50 outline-none w-full"
            placeholder="NYC"
          />
        </div>
        <div className="tile-divider hidden sm:block" />

        <div className="tile-field flex-1 flex flex-col justify-center px-4 py-3">
          <label className="text-[11px] uppercase tracking-wide text-white/70">Depart</label>
          <input
            type="date"
            value={departDate}
            onChange={(e) => setDepartDate(e.target.value)}
            required
            className="bg-transparent text-white font-semibold outline-none w-full [color-scheme:dark]"
          />
        </div>

        {tripType === "return" && (
          <>
            <div className="tile-divider hidden sm:block" />
            <div className="tile-field flex-1 flex flex-col justify-center px-4 py-3">
              <label className="text-[11px] uppercase tracking-wide text-white/70">Return</label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                required
                className="bg-transparent text-white font-semibold outline-none w-full [color-scheme:dark]"
              />
            </div>
          </>
        )}

        <button
          type="submit"
          className="bg-demly-blueDeep hover:bg-demly-ink transition-colors text-white font-semibold px-8 py-3 flex items-center justify-center"
        >
          Search
        </button>
      </div>
    </form>
  );
}
