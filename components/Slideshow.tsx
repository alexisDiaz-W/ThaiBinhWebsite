"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Photo } from "@/lib/content";

export default function Slideshow({ slides, interval = 3500 }: { slides: Photo[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [paused, slides.length, interval, i]);

  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sand sm:aspect-[16/8]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of our stores"
    >
      {slides.map((s, n) => (
        <div
          key={n}
          aria-hidden={n !== i}
          className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}
        >
          {s.src ? (
            <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1152px) 1104px, 100vw" priority={n === 0} className="object-cover" style={{ objectPosition: s.position }} />
          ) : (
            <div
              className="absolute inset-0 flex items-end p-5 text-xs uppercase tracking-widest text-ink/40"
              style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgb(0 0 0 / 0.03) 14px 28px)" }}
            >
              Slide {n + 1}: {s.alt}
            </div>
          )}
        </div>
      ))}
      <button
        onClick={() => go(-1)}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/80 text-xl text-ink backdrop-blur transition hover:bg-cream"
      >
        ←
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/80 text-xl text-ink backdrop-blur transition hover:bg-cream"
      >
        →
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Show photo ${n + 1}`}
            className={`h-2 w-2 rounded-full transition ${n === i ? "bg-cream" : "bg-cream/50"}`}
          />
        ))}
      </div>
    </div>
  );
}
