import { site, stores } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-32 bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl">{site.name}</p>
          <p className="mt-2 text-cream/70">{site.tagline}</p>
        </div>
        {stores.map((s) => (
          <div key={s.slug} className="text-sm text-cream/80">
            <p className="mb-2 font-medium text-cream">{s.name}</p>
            {s.address.map((l) => <p key={l}>{l}</p>)}
            <a href={`tel:${s.phone.replace(/\D/g, "")}`} className="mt-2 inline-block underline">{s.phone}</a>
          </div>
        ))}
      </div>
      <p className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {site.name}
      </p>
    </footer>
  );
}
