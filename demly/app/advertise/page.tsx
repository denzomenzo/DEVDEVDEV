"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function AdvertisePage() {
  const [form, setForm] = useState({ company: "", email: "", budget: "", notes: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const { error } = await supabase.from("advertiser_leads").insert({
      company_name: form.company,
      contact_email: form.email,
      monthly_budget_gbp: form.budget ? Number(form.budget) : null,
      notes: form.notes,
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="bg-demly-blueDeep">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h1 className="font-display text-white text-4xl font-semibold">Advertise on DEMLY</h1>
          <p className="text-white/70 mt-3 max-w-xl mx-auto">
            Put your fare, hotel rate, or offer in front of travellers at the exact moment they're comparing prices —
            priced per route, per click.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-xl font-semibold text-demly-ink mb-4">How placements work</h2>
          <ul className="space-y-4 text-sm text-demly-ink/70">
            <li>
              <span className="font-semibold text-demly-ink">Route targeting.</span> Bid on specific
              origin–destination pairs, or run across all searches.
            </li>
            <li>
              <span className="font-semibold text-demly-ink">Pay per click.</span> You're only charged when a
              traveller clicks through to your site.
            </li>
            <li>
              <span className="font-semibold text-demly-ink">Affiliate tracking built in.</span> Placements support
              impact.com postback tracking, so conversions attribute cleanly to your existing affiliate account.
            </li>
          </ul>

          <div className="mt-8 border border-demly-line rounded-block p-5 bg-demly-mist">
            <p className="text-xs uppercase tracking-wide text-demly-ink/50 mb-2">Preview</p>
            <div className="bg-white border border-demly-blue/30 rounded-block p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-demly-ink/50">Sponsored</span>
                <p className="font-semibold text-demly-ink">Your headline here</p>
                <p className="text-sm text-demly-ink/60">Your company name</p>
              </div>
              <span className="text-demly-blue font-semibold text-sm">View deal →</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="border border-demly-line rounded-block p-6">
          <h2 className="font-display text-xl font-semibold text-demly-ink mb-4">Get in touch</h2>

          {status === "sent" ? (
            <p className="text-demly-blue font-medium">
              Thanks — we've got your details and will follow up within 1 business day.
            </p>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-demly-ink">Company name</label>
                <input
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-demly-ink">Contact email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-demly-ink">Monthly budget (£, optional)</label>
                <input
                  type="number"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-demly-ink">Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-demly-blue text-white font-semibold px-5 py-2.5 rounded-block hover:bg-demly-blueDark disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Submit"}
              </button>
              {status === "error" && (
                <p className="text-sm text-red-600">Something went wrong — check your Supabase connection and try again.</p>
              )}
            </div>
          )}
        </form>
      </section>
      <SiteFooter />
    </main>
  );
}
