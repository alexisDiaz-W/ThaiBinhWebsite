import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { stores } from "@/lib/content";

export const metadata: Metadata = { title: "Locations & Hours" };

export default function LocationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <h1 className="text-5xl sm:text-7xl">Visit us</h1>
      <p className="mt-6 max-w-xl text-xl text-ink/70">Two stores, same family welcome.</p>
      <div className="mt-16 space-y-20">
        {stores.map((s, i) => (
          <Reveal key={s.slug} id={s.slug} className="scroll-mt-24 grid items-center gap-10 md:grid-cols-2">
            <Photo name={s.photo} className={`aspect-[4/3] rounded-2xl ${i % 2 ? "md:order-2" : ""}`} />
            <div>
              <h2 className="text-4xl">{s.name}</h2>
              <address className="mt-4 not-italic text-ink/70">{s.address.map((l) => <p key={l}>{l}</p>)}</address>
              <a href={`tel:${s.phone.replace(/\D/g, "")}`} className="mt-2 inline-block underline">{s.phone}</a>
              <dl className="mt-6 max-w-xs space-y-1 text-sm">
                {s.hours.map((h) => (
                  <div key={h.days} className="flex justify-between border-b border-ink/10 py-2">
                    <dt>{h.days}</dt><dd className="text-ink/70">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <a href={s.mapUrl} target="_blank" rel="noreferrer"
                 className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-cream transition hover:bg-chili">Get directions</a>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
