import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="max-w-3xl mx-auto px-6 py-16 prose-sm">
        <h1 className="font-display text-4xl font-semibold text-demly-ink mb-6">Terms of Service</h1>
        <p className="text-demly-ink/70 leading-relaxed mb-4">
          Placeholder terms — replace this page with real terms drafted or reviewed by a lawyer
          before taking real bookings or advertiser payments. At minimum, cover: that DEMLY is a
          search/comparison service and not the seller of record for any flight; that fare and
          availability data comes from third parties and can change without notice; and the terms
          governing advertiser placements on the site.
        </p>
        <p className="text-demly-ink/70 leading-relaxed">
          Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
