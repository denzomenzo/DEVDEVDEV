import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-demly-line">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-demly-ink/60">
        <span>© {new Date().getFullYear()} DEMLY</span>
        <div className="flex gap-5">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/advertise" className="text-demly-blue font-medium">
            Advertise on DEMLY
          </Link>
        </div>
      </div>
    </footer>
  );
}
