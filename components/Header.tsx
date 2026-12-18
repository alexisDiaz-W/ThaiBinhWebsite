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
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl tracking-tight">{site.name}</Link>
        <nav className="flex gap-5 text-sm sm:gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="underline-offset-8 hover:underline">{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
