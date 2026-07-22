# DEMLY — flight search

Next.js 14 (App Router) + TypeScript + Tailwind + Supabase. Landing page, live
results page (Supabase Realtime), and a self-serve "Advertise on DEMLY" page.

## 1. Supabase setup

1. Create a project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql` (creates tables, RLS policies,
   and turns on Realtime for `flight_results` and `ad_placements`).
3. Optionally run `supabase/seed.sql` to see sample fares immediately.
4. Copy `.env.local.example` to `.env.local` and fill in your project URL and
   anon key (Project Settings → API).

## 2. Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Search LON → NYC with any dates to see the
seeded fares on `/search`.

## 3. Deploy to Vercel

```bash
npm i -g vercel
vercel
```

In the Vercel project settings, add the same two env vars from
`.env.local.example` (Project → Settings → Environment Variables), then
redeploy.

## 4. Real flight data

The results page reads from the `flight_results` table and updates **live**
via Supabase Realtime whenever that table changes — it doesn't call a flights
API directly from the browser (API keys should never live client-side).

To get real fares flowing:

1. Pick a flights API provider — Duffel, Amadeus Self-Service, or Kiwi/Tequila
   are the common starting points for a meta-search product.
2. Fill in `scripts/sync-flights.ts` with that provider's request/response
   shape.
3. Run it on a schedule (Vercel Cron pointed at a small API route, or any
   external cron) so `flight_results` stays fresh. Every upsert triggers a
   realtime push to anyone with that results page open.

## 5. Advertise on DEMLY

`/advertise` collects leads into `advertiser_leads`. Once you manually (or via
a future admin panel) create a row in `ad_placements`, it shows as the
sponsored slot at the top of matching search results.

`target_route` uses the `ORIGIN-DESTINATION` format (e.g. `LON-NYC`) to target
a specific route, or leave it `null` to show on every search.

For impact.com-tracked clicks, append your impact.com tracking link as the
`click_url` when creating the placement — DEMLY doesn't need any special
integration for that, since it's just an outbound link.

## Structure

```
app/
  page.tsx            landing page + hero search
  search/page.tsx      realtime results page
  advertise/page.tsx   advertiser lead form
components/
  SearchBar.tsx        shared tile-style search input
lib/
  supabase.ts          browser Supabase client + types
supabase/
  schema.sql           tables, RLS, realtime publication
  seed.sql             sample fares + one ad placement
scripts/
  sync-flights.ts       stub for your flights API provider
```
