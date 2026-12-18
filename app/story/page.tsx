import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { site, story } from "@/lib/content";

export const metadata: Metadata = { title: "Our Story" };

export default function StoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <p className="mb-4 text-sm uppercase tracking-widest text-chili">{site.years} years</p>
      <h1 className="max-w-3xl text-5xl sm:text-7xl">Our story</h1>
      <p className="mt-6 max-w-2xl text-xl text-ink/70">{story.intro}</p>

      <ol className="mt-20 space-y-12 border-l border-ink/20 pl-8">
        {story.chapters.map((c) => (
          <Reveal key={c.title}>
            <li>
              <p className="text-sm uppercase tracking-widest text-chili">{c.year}</p>
              <h2 className="mt-1 text-3xl">{c.title}</h2>
              <p className="mt-2 max-w-xl text-ink/70">{c.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-28 grid items-center gap-10 md:grid-cols-2">
        <Photo name="family" className="aspect-[4/3] rounded-2xl" />
        <div>
          <p className="text-sm uppercase tracking-widest text-chili">Recognition</p>
          <h2 className="mt-2 text-4xl">{story.award.title}</h2>
          <p className="mt-4 text-ink/70">{story.award.text}</p>
        </div>
      </Reveal>

      <Reveal className="mt-28">
        <Photo name="celebration" className="aspect-[16/7] rounded-2xl" sizes="100vw" />
      </Reveal>
    </div>
  );
}
