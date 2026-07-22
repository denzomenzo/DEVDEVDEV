import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl font-semibold text-demly-ink mb-6">About DEMLY</h1>
        <p className="text-demly-ink/70 leading-relaxed mb-4">
          DEMLY searches across airlines and travel sites at once, so you can compare real fares
          side by side instead of checking each one separately.
        </p>
        <p className="text-demly-ink/70 leading-relaxed mb-4">
          We don't sell tickets ourselves — when you find a fare you like, you book directly with
          the airline or travel site offering it. DEMLY is supported by advertising and referral
          partnerships, not by adding a markup to your fare.
        </p>
        <p className="text-demly-ink/70 leading-relaxed">
          We're an early-stage company building this one route and one feature at a time —
          feedback from people actually searching for flights shapes what we build next.
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
