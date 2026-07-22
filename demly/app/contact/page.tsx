"use client";

import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Reuses advertiser_leads as a general inbound-message table for now —
    // swap in a dedicated `contact_messages` table if volume grows.
    const { error } = await supabase.from("advertiser_leads").insert({
      company_name: form.name,
      contact_email: form.email,
      notes: `[Contact form] ${form.message}`,
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="max-w-xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl font-semibold text-demly-ink mb-6">Contact us</h1>

        {status === "sent" ? (
          <p className="text-demly-blue font-medium">Thanks — we'll get back to you shortly.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-demly-ink">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-demly-ink">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-demly-ink">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 w-full border border-demly-line rounded-block px-3 py-2 outline-none focus:border-demly-blue"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-demly-blue text-white font-semibold px-5 py-2.5 rounded-block hover:bg-demly-blueDark disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send"}
            </button>
            {status === "error" && (
              <p className="text-sm text-red-600">Something went wrong — check your Supabase connection.</p>
            )}
          </form>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
