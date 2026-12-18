import Image from "next/image";
import { photos } from "@/lib/content";

export default function Photo({
  name,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  name: keyof typeof photos | string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const p = photos[name];
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {p?.src ? (
        <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-end p-4 text-xs uppercase tracking-widest text-ink/40"
             style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgb(0 0 0 / 0.03) 14px 28px)" }}>
          Photo: {name}
        </div>
      )}
    </div>
  );
}
