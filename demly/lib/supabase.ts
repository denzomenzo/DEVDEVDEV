import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Single browser client instance, reused across the app.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: { params: { eventsPerSecond: 5 } },
});

export type FlightResult = {
  id: string;
  origin: string;
  destination: string;
  depart_date: string;
  return_date: string | null;
  airline: string;
  price_gbp: number;
  duration_minutes: number;
  stops: number;
  deep_link: string;
  updated_at: string;
};

export type AdPlacement = {
  id: string;
  advertiser_name: string;
  headline: string;
  target_route: string | null;
  image_url: string | null;
  click_url: string;
  active: boolean;
};
