import SearchBar from "@/components/SearchBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="relative bg-demly-blue overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="grid grid-cols-6 h-full">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="border border-white/40" />
            ))}
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 text-center">
          <h1 className="font-display text-white text-4xl sm:text-5xl font-semibold leading-tight">
            Find flights for less.
          </h1>
          <p className="text-white/80 mt-3 mb-10 text-lg">
            DEMLY checks hundreds of airlines and travel sites at once, then shows you the deal that's actually the best one.
          </p>
          <SearchBar />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-3 gap-8">
        {[
          {
            title: "One search, every site",
            body: "We query airlines and agencies in parallel so you don't open thirty tabs to compare a fare.",
          },
          {
            title: "Prices update live",
            body: "Fares refresh in real time on the results page — no stale screenshots, no re-searching.",
          },
          {
            title: "No booking fee from us",
            body: "You book directly with the airline or agent. DEMLY is paid by advertisers, not by marking up your fare.",
          },
        ].map((f) => (
          <div key={f.title} className="border-t-2 border-demly-blue pt-4">
            <h3 className="font-display text-lg font-semibold text-demly-ink">{f.title}</h3>
            <p className="text-sm text-demly-ink/70 mt-2">{f.body}</p>
          </div>
        ))}
      </section>

      <SiteFooter />
    </main>
  );
}
