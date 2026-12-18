import Link from "next/link";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { highlights, site, stores } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-16 md:grid-cols-2 md:pt-24">
        <div>
          <p className="mb-4 text-sm uppercase tracking-widest text-chili">Since {site.since}</p>
          <h1 className="text-5xl uppercase leading-[1.05] sm:text-7xl">Thai Binh Company</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            {stores.map((s) => (
              <Link key={s.slug} href={`/locations#${s.slug}`} className="rounded-full bg-ink px-6 py-3 text-cream transition hover:bg-chili">{s.name} Supermarket</Link>
            ))}
          </div>
          <p className="mt-8 max-w-md text-lg text-ink/70">{site.description}</p>
        </div>
        <Photo name="hero" priority className="aspect-[4/5] rounded-t-full" />
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <div className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-3">
          {highlights.map((h) => (
            <Reveal key={h.title} className="bg-sand p-8">
              <h2 className="text-2xl">{h.title}</h2>
              <p className="mt-3 text-ink/70">{h.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-4 px-6 md:grid-cols-3">
        <Reveal><Photo name="produce" className="aspect-square rounded-2xl" sizes="33vw" /></Reveal>
        <Reveal><Photo name="shelves" className="aspect-square rounded-2xl md:mt-12" sizes="33vw" /></Reveal>
        <Reveal><Photo name="celebration" className="aspect-square rounded-2xl" sizes="33vw" /></Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <Reveal className="rounded-3xl bg-leaf p-10 text-cream md:p-16">
          <p className="text-sm uppercase tracking-widest text-cream/70">Award-winning</p>
          <h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Honored by the city after {site.years} years of serving the neighborhood.</h2>
          <Link href="/story" className="mt-8 inline-block underline underline-offset-8">Read our story →</Link>
        </Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <h2 className="text-4xl">Two stores, one family.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {stores.map((s) => (
            <Link key={s.slug} href={`/locations#${s.slug}`} className="group rounded-2xl border border-ink/15 p-6 transition hover:border-ink">
              <p className="font-serif text-2xl">{s.name}</p>
              <p className="mt-2 text-ink/70">{s.address.join(", ")}</p>
              <p className="mt-1 text-ink/70">{s.hours[0].days}: {s.hours[0].time}</p>
              <span className="mt-4 inline-block text-chili transition group-hover:translate-x-1">Details →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
