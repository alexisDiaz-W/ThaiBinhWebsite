import Link from "next/link";
import { site } from "@/lib/content";

const links = [
  { href: "/", label: "Home" },
  { href: "/story", label: "Our Story" },
  { href: "/locations", label: "Locations" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-3 sm:flex-row sm:justify-between sm:py-4">
        <Link href="/" className="whitespace-nowrap font-serif text-2xl tracking-tight">{site.name}</Link>
        <nav className="flex gap-6 whitespace-nowrap text-sm sm:gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="underline-offset-8 hover:underline">{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
