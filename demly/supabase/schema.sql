-- DEMLY schema
-- Run this in the Supabase SQL editor for your project.

create extension if not exists "uuid-ossp";

-- Flight search results cache, refreshed by a scheduled function that
-- calls a flights API (e.g. Amadeus, Duffel, Kiwi/Tequila) and upserts here.
-- The frontend subscribes to this table via Supabase Realtime so prices
-- update live on screen without a page refresh.
create table if not exists flight_results (
  id uuid primary key default uuid_generate_v4(),
  origin text not null,
  destination text not null,
  depart_date date not null,
  return_date date,
  airline text not null,
  price_gbp numeric(10,2) not null,
  duration_minutes int not null,
  stops int not null default 0,
  deep_link text not null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_flight_results_route
  on flight_results (origin, destination, depart_date);

-- Saved searches so we know which routes to keep refreshing / alert on.
create table if not exists saved_searches (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users (id),
  origin text not null,
  destination text not null,
  depart_date date not null,
  return_date date,
  target_price_gbp numeric(10,2),
  created_at timestamptz not null default now()
);

-- Advertise-on-DEMLY placements (the KAYAK-style sponsored slot).
create table if not exists ad_placements (
  id uuid primary key default uuid_generate_v4(),
  advertiser_name text not null,
  headline text not null,
  target_route text,           -- e.g. 'LON-NYC', null = shown everywhere
  image_url text,
  click_url text not null,
  active boolean not null default true,
  starts_at date not null default current_date,
  ends_at date,
  created_at timestamptz not null default now()
);

-- Advertiser billing/self-serve signups from the "Advertise on DEMLY" page.
create table if not exists advertiser_leads (
  id uuid primary key default uuid_generate_v4(),
  company_name text not null,
  contact_email text not null,
  monthly_budget_gbp numeric(10,2),
  notes text,
  status text not null default 'new', -- new | contacted | live
  created_at timestamptz not null default now()
);

-- Enable Realtime on the tables the frontend listens to.
alter publication supabase_realtime add table flight_results;
alter publication supabase_realtime add table ad_placements;

-- Row Level Security
alter table saved_searches enable row level security;
create policy "Users manage their own saved searches"
  on saved_searches for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

alter table flight_results enable row level security;
create policy "Flight results are public read"
  on flight_results for select using (true);

alter table ad_placements enable row level security;
create policy "Active ad placements are public read"
  on ad_placements for select using (active = true);

alter table advertiser_leads enable row level security;
create policy "Anyone can submit an advertiser lead"
  on advertiser_leads for insert with check (true);
