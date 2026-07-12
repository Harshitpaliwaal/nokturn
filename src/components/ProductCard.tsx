import { useState } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/shop";
import { eur } from "@/lib/shop";

export function ProductCard({
  p,
  onFav,
  onBag,
  className = "shrink-0 w-[78vw] sm:w-[46vw] md:w-[32vw] lg:w-[24vw] snap-start",
}: {
  p: Product;
  onFav: () => void;
  onBag: () => void;
  className?: string;
}) {
  const [size, setSize] = useState<string | null>(null);
  return (
    <article className={`${className} group`}>
      <div className="relative aspect-[3/4] bg-card overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none select-none"
          draggable={false}
        />
        {p.badge && (
          <span className="absolute top-3 left-3 font-mono-label bg-bone text-ink px-2 py-1">
            {p.badge}
          </span>
        )}
        <button
          onClick={onFav}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-ink/50 backdrop-blur-sm grid place-items-center hover:bg-accent transition"
          aria-label="Add to favorites"
        >
          <Heart className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition duration-500 translate-y-2 group-hover:translate-y-0">
          <button onClick={onBag} className="w-full bracket-cta-solid justify-center">[ QUICK ADD ]</button>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="font-mono-label text-muted-foreground">{p.collection}</div>
          <h3 className="mt-1 text-sm truncate">{p.name}</h3>
        </div>
        <div className="text-sm font-mono tabular-nums shrink-0">{eur(p.price)}</div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.sizes.map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`font-mono-label px-2.5 py-1 border transition ${
              size === s ? "bg-bone text-ink border-bone" : "border-hairline hover:border-bone"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </article>
  );
}
