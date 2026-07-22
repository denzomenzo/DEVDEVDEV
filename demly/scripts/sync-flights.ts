/**
 * Run on a schedule (Vercel Cron, or any external scheduler) — never in the browser,
 * since it uses the service_role key and your flights API key.
 *
 * Usage: npx tsx scripts/sync-flights.ts
 *
 * Wire in a real provider (Amadeus, Duffel, Kiwi/Tequila) inside fetchLiveFares().
 * Every upsert here fires a Postgres change event, which the results page picks up
 * live via its Supabase Realtime subscription — no page refresh needed.
 */
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!; // set in your scheduler's env, not .env.local
const flightsApiKey = process.env.FLIGHTS_API_KEY!;

const supabase = createClient(supabaseUrl, serviceKey);

type Route = { origin: string; destination: string; departDate: string; returnDate?: string };

const ROUTES_TO_TRACK: Route[] = [
  { origin: "LON", destination: "NYC", departDate: "2026-09-14", returnDate: "2026-09-21" },
  // Add more tracked routes here, or pull the list from `saved_searches`.
];

async function fetchLiveFares(route: Route) {
  // TODO: replace with a real call, e.g.:
  // const res = await fetch(`https://api.duffel.com/air/offer_requests`, {
  //   headers: { Authorization: `Bearer ${flightsApiKey}` },
  //   ...
  // });
  // return res.json();
  throw new Error("Connect a real flights API provider here before running in production.");
}

async function run() {
  for (const route of ROUTES_TO_TRACK) {
    const fares = await fetchLiveFares(route);
    // Shape `fares` into rows matching the flight_results table, then upsert:
    // await supabase.from("flight_results").upsert(fares.map(f => ({ ...route, ...f })));
    console.log("Synced", route, fares);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
