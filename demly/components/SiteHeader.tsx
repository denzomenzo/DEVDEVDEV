import Image from "next/image";
import Link from "next/link";

export default function SiteHeader({ variant = "light" }: { variant?: "light" | "blue" }) {
  const isBlue = variant === "blue";
  return (
    <header className={isBlue ? "bg-demly-blue" : "bg-white"}>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        <Link href="/">
          <Image src="/demly-logo.png" alt="DEMLY" width={130} height={38} priority />
        </Link>
        <nav
          className={`hidden md:flex items-center gap-6 text-sm font-medium ${
            isBlue ? "text-white" : "text-demly-blueDeep"
          }`}
        >
          <Link href="/search">Flights</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link
            href="/advertise"
            className={isBlue ? "font-semibold text-white" : "font-semibold text-demly-blue"}
          >
            Advertise on DEMLY
          </Link>
        </nav>
      </div>
    </header>
  );
}
