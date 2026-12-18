import Link from "next/link";
import Photo from "@/components/Photo";
import Slideshow from "@/components/Slideshow";
import Reveal from "@/components/Reveal";
import { highlights, slides, stores } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-14 text-center md:pt-20">
        <h1 className="whitespace-nowrap text-[clamp(1.6rem,7.5vw,5.5rem)] uppercase leading-none">Thai Binh Company</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {stores.map((s) => (
            <Link key={s.slug} href={`/locations#${s.slug}`} className="rounded-full bg-ink px-6 py-3 text-cream transition hover:bg-chili">{s.name} Supermarket</Link>
          ))}
        </div>
        <div className="mt-12">
          <Slideshow slides={slides} />
        </div>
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

      <section className="mx-auto mt-28 grid max-w-6xl gap-4 px-6 md:grid-cols-4">
        <Reveal><Photo name="backdrop" className="aspect-square rounded-2xl" sizes="25vw" /></Reveal>
        <Reveal><Photo name="mascot" className="aspect-square rounded-2xl" sizes="25vw" /></Reveal>
        <Reveal><Photo name="shelves" className="aspect-square rounded-2xl md:mt-12" sizes="25vw" /></Reveal>
        <Reveal><Photo name="celebration" className="aspect-square rounded-2xl" sizes="25vw" /></Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <Reveal className="rounded-3xl bg-leaf p-10 text-cream md:p-16">
          <p className="text-sm uppercase tracking-widest text-cream/70">Award-winning</p>
          <h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Honored by the city after decades of serving the neighborhood.</h2>
          <Link href="/story" className="mt-8 inline-block underline underline-offset-8">Read our story →</Link>
        </Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <h2 className="text-4xl">Two stores, one family.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {stores.map((s) => (
            <Link key={s.slug} href={`/locations#${s.slug}`} className="group rounded-2xl border border-ink/15 p-6 transition hover:border-ink">
              <p className="font-serif text-2xl">{s.name}</p>
              <p className="mt-1 text-sm uppercase tracking-widest text-chili">Since {s.since}</p>
              <p className="mt-2 text-ink/70">{s.address.join(", ")}</p>
              <p className="mt-1 text-ink/70">{s.hours[1].days}: {s.hours[1].time}</p>
              <span className="mt-4 inline-block text-chili transition group-hover:translate-x-1">Details →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
