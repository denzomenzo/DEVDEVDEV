"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { supabase, FlightResult, AdPlacement } from "@/lib/supabase";
import SearchBar from "@/components/SearchBar";
import SiteFooter from "@/components/SiteFooter";

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

function ResultsInner() {
  const params = useSearchParams();
  const origin = params.get("origin") ?? "LON";
  const destination = params.get("destination") ?? "NYC";
  const departDate = params.get("depart") ?? "";

  const [results, setResults] = useState<FlightResult[]>([]);
  const [ad, setAd] = useState<AdPlacement | null>(null);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<"price" | "duration">("price");
  const [flashRow, setFlashRow] = useState<string | null>(null);

  // Initial fetch
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const { data } = await supabase
        .from("flight_results")
        .select("*")
        .eq("origin", origin)
        .eq("destination", destination)
        .eq("depart_date", departDate || "1970-01-01");
      if (!cancelled) {
        setResults((data as FlightResult[]) ?? []);
        setLoading(false);
      }

      const { data: adData } = await supabase
        .from("ad_placements")
        .select("*")
        .eq("active", true)
        .or(`target_route.eq.${origin}-${destination},target_route.is.null`)
        .limit(1)
        .maybeSingle();
      if (!cancelled) setAd((adData as AdPlacement) ?? null);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [origin, destination, departDate]);

  // Realtime subscription: live price/availability updates for this route
  useEffect(() => {
    const channel = supabase
      .channel(`flight_results:${origin}-${destination}-${departDate}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "flight_results",
          filter: `origin=eq.${origin}`,
        },
        (payload) => {
          const row = payload.new as FlightResult;
          if (row.destination !== destination || row.depart_date !== departDate) return;

          setResults((prev) => {
            const idx = prev.findIndex((r) => r.id === row.id);
            if (idx === -1) return [...prev, row];
            const next = [...prev];
            next[idx] = row;
            return next;
          });
          setFlashRow(row.id);
          setTimeout(() => setFlashRow(null), 1200);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [origin, destination, departDate]);

  const sorted = [...results].sort((a, b) =>
    sort === "price" ? a.price_gbp - b.price_gbp : a.duration_minutes - b.duration_minutes
  );

  return (
    <main className="min-h-screen bg-demly-mist">
      <header className="bg-demly-blue">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-8">
          <Link href="/">
            <Image src="/demly-logo.png" alt="DEMLY" width={110} height={32} />
          </Link>
          <div className="flex-1">
            <SearchBar compact />
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-display text-2xl font-semibold text-demly-ink">
            {origin} → {destination}
            {departDate ? ` · ${departDate}` : ""}
          </h1>
          <div className="flex gap-2 text-sm">
            <button
              onClick={() => setSort("price")}
              className={`px-3 py-1.5 rounded-block border ${
                sort === "price" ? "bg-demly-blue text-white border-demly-blue" : "border-demly-line bg-white"
              }`}
            >
              Cheapest
            </button>
            <button
              onClick={() => setSort("duration")}
              className={`px-3 py-1.5 rounded-block border ${
                sort === "duration" ? "bg-demly-blue text-white border-demly-blue" : "border-demly-line bg-white"
              }`}
            >
              Fastest
            </button>
          </div>
        </div>

        {ad && (
          <a
            href={ad.click_url}
            target="_blank"
            rel="noopener noreferrer"
            className="block mb-6 border border-demly-blue/30 bg-white rounded-block p-4 flex items-center justify-between hover:border-demly-blue transition-colors"
          >
            <div>
              <span className="text-[10px] uppercase tracking-wide text-demly-ink/50">Sponsored</span>
              <p className="font-semibold text-demly-ink">{ad.headline}</p>
              <p className="text-sm text-demly-ink/60">{ad.advertiser_name}</p>
            </div>
            <span className="text-demly-blue font-semibold text-sm">View deal →</span>
          </a>
        )}

        {loading && <p className="text-demly-ink/60">Searching hundreds of sites…</p>}

        {!loading && sorted.length === 0 && (
          <div className="bg-white border border-demly-line rounded-block p-10 text-center">
            <p className="font-semibold text-demly-ink">No fares loaded for this route yet.</p>
            <p className="text-sm text-demly-ink/60 mt-1">
              Connect a flights API and populate <code>flight_results</code> to see live fares here.
            </p>
          </div>
        )}

        <div className="space-y-3">
          {sorted.map((r) => (
            <div
              key={r.id}
              className={`bg-white border rounded-block p-4 flex items-center justify-between transition-colors ${
                flashRow === r.id ? "border-demly-blue bg-demly-mist" : "border-demly-line"
              }`}
            >
              <div className="flex items-center gap-6">
                <span className="font-semibold text-demly-ink w-28">{r.airline}</span>
                <span className="text-sm text-demly-ink/70">{formatDuration(r.duration_minutes)}</span>
                <span className="text-sm text-demly-ink/70">
                  {r.stops === 0 ? "Direct" : `${r.stops} stop${r.stops > 1 ? "s" : ""}`}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-display text-xl font-semibold text-demly-blueDeep">
                  £{r.price_gbp.toFixed(0)}
                </span>
                <a
                  href={r.deep_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-demly-blue text-white text-sm font-semibold px-4 py-2 rounded-block hover:bg-demly-blueDark"
                >
                  Select
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading…</div>}>
      <ResultsInner />
    </Suspense>
  );
}
