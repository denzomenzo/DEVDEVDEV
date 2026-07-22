import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl font-semibold text-demly-ink mb-6">Privacy Policy</h1>
        <p className="text-demly-ink/70 leading-relaxed mb-4">
          Placeholder policy — replace before launch. At minimum, disclose: what's stored in
          Supabase (search history, saved searches, contact/advertiser form submissions), that
          clicking a fare takes users to a third-party airline or agent site with its own privacy
          policy, and how advertiser/affiliate tracking (e.g. impact.com click IDs) works.
        </p>
        <p className="text-demly-ink/70 leading-relaxed">
          Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
