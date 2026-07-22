-- Sample data so you can see the realtime results page working before
-- you've wired up a real flights API. Safe to delete once live data flows in.

insert into flight_results (origin, destination, depart_date, return_date, airline, price_gbp, duration_minutes, stops, deep_link)
values
  ('LON', 'NYC', '2026-09-14', '2026-09-21', 'DemlyAir', 312.00, 495, 0, 'https://example.com/book/1'),
  ('LON', 'NYC', '2026-09-14', '2026-09-21', 'Atlantic Wings', 289.50, 560, 1, 'https://example.com/book/2'),
  ('LON', 'NYC', '2026-09-14', '2026-09-21', 'BlueSky', 340.00, 470, 0, 'https://example.com/book/3'),
  ('LON', 'NYC', '2026-09-14', '2026-09-21', 'Skyline Express', 265.00, 610, 1, 'https://example.com/book/4');

insert into ad_placements (advertiser_name, headline, target_route, click_url)
values
  ('Atlantic Wings', 'Book direct and save 5% on LON–NYC fares', 'LON-NYC', 'https://example.com/atlantic-wings-offer');
