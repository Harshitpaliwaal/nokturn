import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Instagram,
  ChevronDown,
  Plus,
  Minus,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import campaign from "@/assets/campaign.jpg";
import film from "@/assets/film.jpg";
import manifesto from "@/assets/manifesto.jpg";
import collectionWitch from "@/assets/collection-witch.jpg";
import collectionMetal from "@/assets/collection-metal.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";

import {
  PRODUCTS,
  CATEGORIES,
  MEGA_CATS,
  eur,
  
  type Product,
} from "@/lib/shop";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const COLLECTIONS_TICKER = ["WITCH", "METAL", "REBEL", "SS_'25", "NOKTURN NOIR", "AFTER MIDNIGHT", "BRUISED BLOOM"];

function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    const down = (e: PointerEvent) => {
      isDown = true;
      el.setPointerCapture(e.pointerId);
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      el.scrollLeft = scrollLeft - (x - startX) * 1.2;
    };
    const up = () => { isDown = false; el.style.cursor = "grab"; };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointerleave", up);
    };
  }, []);
  return ref;
}

/* ---------------- preloader ---------------- */

function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setPct(Math.floor(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return (
    <div className="fixed inset-0 z-[100] bg-background grain-overlay flex flex-col items-center justify-center">
      <div className="font-display text-[18vw] md:text-[10vw] leading-none tracking-tight">
        NOKTURN
      </div>
      <div className="mt-8 flex items-center gap-4 font-mono text-xs tracking-[0.3em]">
        <div className="w-[40vw] max-w-[420px] h-px bg-hairline overflow-hidden">
          <div
            className="h-full bg-bone transition-[width] duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="tabular-nums">{String(pct).padStart(3, "0")}%</span>
      </div>
    </div>
  );
}

/* ---------------- header ---------------- */

function Header({
  onMenu, onSearch, onFavs, onBag, cartCount, favCount, solid,
}: {
  onMenu: () => void; onSearch: () => void; onFavs: () => void; onBag: () => void;
  cartCount: number; favCount: number; solid: boolean;
}) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        solid ? "bg-background/85 backdrop-blur-md border-b border-hairline" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-5 md:px-10 h-16">
        <button onClick={onMenu} className="flex items-center gap-3 font-mono-label hover:text-accent transition">
          <Menu className="w-4 h-4" strokeWidth={1.5} />
          <span className="hidden sm:inline">Menu</span>
        </button>
        <a href="/" className="font-display text-2xl md:text-3xl tracking-tight">NOKTURN</a>
        <div className="flex items-center gap-5">
          <button onClick={onSearch} className="hover:text-accent transition" aria-label="Search">
            <Search className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button onClick={onFavs} className="hover:text-accent transition relative font-mono-label" aria-label="Favorites">
            <Heart className="w-4 h-4 inline" strokeWidth={1.5} />
            <span className="ml-1.5 hidden sm:inline">[{favCount}]</span>
          </button>
          <button onClick={onBag} className="hover:text-accent transition relative font-mono-label" aria-label="Bag">
            <ShoppingBag className="w-4 h-4 inline" strokeWidth={1.5} />
            <span className="ml-1.5 hidden sm:inline">[{cartCount}]</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

function Hero({ onScrollNext }: { onScrollNext: () => void }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden grain-overlay">
      <img
        src={hero}
        alt="NOKTURN campaign — model in velvet corset under stage light"
        width={1600}
        height={1920}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />

      <div className="relative z-10 flex flex-col min-h-screen px-5 md:px-10 pt-28 pb-10">
        <div className="flex-1 flex flex-col justify-center max-w-5xl">
          <div className="font-mono-label text-muted-foreground mb-6">
            [ 01. ] &nbsp;— &nbsp; (SS_'25) &nbsp;— &nbsp; NEW COLLECTION LIVE
          </div>
          <h1 className="font-display text-[18vw] sm:text-[15vw] md:text-[12vw] lg:text-[10.5vw] leading-[0.85]">
            NOKTURN
          </h1>
          <p className="mt-8 max-w-xl text-lg md:text-xl leading-snug">
            Softly <span className="font-display text-accent">FEROCIOUS.</span>{" "}
            Elegantly <span className="font-display">UNDONE.</span>
          </p>
          <p className="mt-4 max-w-lg text-sm text-muted-foreground">
            Corsets, mesh, faux fur, velvet, metallics — worn like armour, cut like an invitation.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#new" className="bracket-cta-solid">[ SEE COLLECTION ]</a>
            <a href="#film" className="bracket-cta">[ WHISPER WITH ME ]</a>
          </div>
        </div>

        {/* Collections ticker */}
        <div className="relative mt-16 border-t border-hairline pt-6 overflow-hidden">
          <div className="font-mono-label text-muted-foreground mb-4">[ COLLECTIONS ]</div>
          <div className="flex marquee-track gap-12 whitespace-nowrap">
            {[...COLLECTIONS_TICKER, ...COLLECTIONS_TICKER].map((c, i) => (
              <span key={i} className="font-display text-4xl md:text-6xl opacity-70 hover:opacity-100 hover:text-accent transition cursor-pointer">
                {c} <span className="text-accent">*</span>
              </span>
            ))}
          </div>
        </div>

        <button onClick={onScrollNext} className="absolute bottom-6 right-6 font-mono-label flex items-center gap-2 hover:text-accent transition">
          <span>Scroll</span> <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}

/* ---------------- section eyebrow ---------------- */

function Eyebrow({ n, title, tag }: { n: string; title: string; tag?: string }) {
  return (
    <div className="flex items-end justify-between px-5 md:px-10 mb-10">
      <div>
        <div className="font-mono-label text-muted-foreground mb-3">[ {n}. ] &nbsp; {tag}</div>
        <h2 className="font-display text-6xl md:text-8xl">{title}</h2>
      </div>
    </div>
  );
}

/* ---------------- product card is imported from @/components/ProductCard ---------------- */


/* ---------------- carousel ---------------- */

function DragRail({ children, hint }: { children: ReactNode; hint?: string }) {
  const ref = useDragScroll<HTMLDivElement>();
  return (
    <div className="relative">
      {hint && (
        <div className="absolute -top-10 right-5 md:right-10 font-mono-label text-muted-foreground flex items-center gap-2">
          <span>{hint}</span>
          <ArrowRight className="w-3 h-3" />
        </div>
      )}
      <div
        ref={ref}
        className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 md:px-10 pb-4 cursor-grab select-none"
      >
        {children}
        <div className="shrink-0 w-4" />
      </div>
    </div>
  );
}

/* ---------------- homepage root ---------------- */

function HomePage() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [favs, setFavs] = useState(false);
  const [bag, setBag] = useState(false);
  const [cookies, setCookies] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);
  const [favList, setFavList] = useState<Product[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const newRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (loading) return;
    const t1 = setTimeout(() => setCookies(true), 900);
    const t2 = setTimeout(() => setNewsletter(true), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [loading]);

  const addToBag = (p: Product) => {
    setCart((c) => [...c, p]);
    setToast("Added to bag");
    setTimeout(() => setToast(null), 1600);
  };
  const addToFav = (p: Product) => {
    setFavList((f) => f.some((x) => x.name === p.name) ? f : [...f, p]);
    setToast("Saved to favorites");
    setTimeout(() => setToast(null), 1600);
  };

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}

      <Header
        onMenu={() => setMenu(true)}
        onSearch={() => setSearch(true)}
        onFavs={() => setFavs(true)}
        onBag={() => setBag(true)}
        cartCount={cart.length}
        favCount={favList.length}
        solid={scrolled}
      />

      <main className="overflow-x-hidden">
        <Hero onScrollNext={() => newRef.current?.scrollIntoView({ behavior: "smooth" })} />

        {/* 02 — NEW ARRIVALS */}
        <section ref={newRef} id="new" className="py-24 md:py-32">
          <Eyebrow n="02" title="New Arrivals" tag="(SS_'25) — 24 pieces" />
          <DragRail hint="Drag to explore">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={i} p={p} onFav={() => addToFav(p)} onBag={() => addToBag(p)} />
            ))}
            <div className="shrink-0 w-[78vw] sm:w-[46vw] md:w-[32vw] lg:w-[24vw] snap-start grid place-items-center border border-hairline aspect-[3/4]">
              <Link to="/shop/$category" params={{ category: "new-drop" }} className="bracket-cta">[ SEE ALL &rarr; ]</Link>
            </div>
          </DragRail>
        </section>

        {/* 03 — CAMPAIGN */}
        <section className="relative h-[85vh] md:h-screen overflow-hidden grain-overlay">
          <img src={campaign} alt="NOKTURN campaign — rainy night, faux fur" width={1920} height={1080}
               loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end px-5 md:px-10 pb-16 max-w-3xl">
            <div className="font-mono-label text-muted-foreground mb-4">[ 03. ] &nbsp; CAMPAIGN — AFTER MIDNIGHT</div>
            <h2 className="font-display text-5xl md:text-8xl mb-6">
              We don't <span className="text-accent">DRESS</span> for the day.<br/>
              We dress for what happens <span className="text-accent">AFTER.</span>
            </h2>
            <div className="flex flex-wrap gap-3 mt-4">
              <a href="#" className="bracket-cta-solid">[ SEE CAMPAIGN ]</a>
              <span className="font-mono-label self-center text-muted-foreground">— (COATS / METALLICS)</span>
            </div>
          </div>
        </section>

        {/* 04 — CATEGORIES */}
        <section className="py-24 md:py-32">
          <Eyebrow n="04" title="Categories" tag="Shop the whole wardrobe" />
          <DragRail hint="Drag →">
            {CATEGORIES.map((c) => (
              <Link
                key={c.name}
                to="/shop/$category"
                params={{ category: c.slug }}
                className="shrink-0 w-[70vw] sm:w-[38vw] md:w-[26vw] snap-start group"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-card">
                  <img src={c.image} alt={c.name} loading="lazy"
                       className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                       draggable={false} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <h3 className="font-display text-4xl md:text-5xl">{c.name}</h3>
                    <span className="font-mono-label">[ {c.count} ]</span>
                  </div>
                </div>
              </Link>
            ))}
          </DragRail>
        </section>

        {/* 05 — COLLECTION SPOTLIGHTS */}
        <section className="py-24 md:py-32 space-y-24 md:space-y-32">
          <div className="px-5 md:px-10">
            <div className="font-mono-label text-muted-foreground mb-3">[ 05. ] &nbsp; COLLECTION SPOTLIGHT</div>
          </div>

          <SpotlightBlock
            image={collectionWitch}
            reverse={false}
            eyebrow="(WITCH — SS_'25)"
            title="For the ones who bloom in the dark."
            body="Long velvet, veiled lace, silhouettes cut for candlelight. A collection about the beauty of what we hide."
            count={9}
            cta="[ SEE COLLECTION ]"
          />

          <SpotlightBlock
            image={collectionMetal}
            reverse={true}
            eyebrow="(METAL — LIMITED)"
            title="Chainmail is the new couture."
            body="Chrome-mesh dresses and liquid metal separates. Cold to the touch. Warmer than most people you've met."
            count={7}
            cta="[ SEE COLLECTION ]"
          />
        </section>

        {/* 06 — MANIFESTO */}
        <section className="relative min-h-[90vh] grain-overlay overflow-hidden">
          <img src={manifesto} alt="" width={1920} height={1200}
               loading="lazy" className="absolute inset-0 h-full w-full object-cover object-right" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
          <div className="relative z-10 min-h-[90vh] flex items-center px-5 md:px-10 py-24">
            <div className="max-w-2xl">
              <div className="font-mono-label text-muted-foreground mb-4">[ 06. ] &nbsp; MANIFESTO</div>
              <h2 className="font-display text-5xl md:text-7xl leading-[0.9]">
                Fast fashion is <span className="text-accent">DISPOSABLE.</span><br/>
                Identity <span className="italic font-normal font-display">isn't.</span>
              </h2>
              <p className="mt-8 text-lg text-muted-foreground max-w-lg">
                We make fewer things. We make them to <span className="text-bone font-medium">LAST</span> — through wear,
                weather, and every version of you they'll dress.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#" className="bracket-cta-solid">[ WHO WE ARE ]</a>
                <a href="#" className="bracket-cta">[ HOW WE MAKE ]</a>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — FILM */}
        <section id="film" className="relative h-screen overflow-hidden grain-overlay">
          <img src={film} alt="NOKTURN film still — silhouette in flowing black"
               width={1920} height={1080} loading="lazy"
               className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/60" />
          <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-5">
            <div className="font-mono-label text-muted-foreground mb-4">[ 07. ] &nbsp; FILM — DIRECTED BY THE HOUSE</div>
            <h2 className="font-display text-5xl md:text-8xl max-w-4xl">
              A short film about wearing <span className="text-accent italic font-normal">yourself</span> loudly.
            </h2>
            <p className="mt-8 max-w-xl text-muted-foreground">
              Six minutes of shadow, chrome, breath and velvet. Shot at 3am in a city that pretended not to notice.
              Watch it end-to-end — this is the whole point of us.
            </p>
            <div className="mt-10">
              <a href="#" className="bracket-cta-solid">[ DISCOVER &rarr; ]</a>
            </div>
            <div className="absolute bottom-6 font-mono-label text-muted-foreground">
              Keep scrolling — there's more below the film.
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative border-t border-hairline pt-20 pb-10 px-5 md:px-10 grain-overlay">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2">
              <div className="font-display text-5xl md:text-7xl">NOKTURN</div>
              <p className="mt-4 text-muted-foreground max-w-sm text-sm">
                Softly ferocious. Elegantly undone. Made in Europe, worn everywhere it's dark enough to matter.
              </p>
              <form
                onSubmit={(e) => { e.preventDefault(); setToast("Subscribed"); setTimeout(() => setToast(null), 1600); }}
                className="mt-8 flex max-w-sm border border-hairline"
              >
                <input type="email" required placeholder="your@email"
                       className="flex-1 bg-transparent px-4 py-3 outline-none text-sm placeholder:text-muted-foreground" />
                <button className="bracket-cta-solid border-0">[ JOIN ]</button>
              </form>
            </div>
            <FooterCol
              title="Shop"
              items={[
                { label: "New Arrivals", slug: "new-drop" },
                { label: "Corsets", slug: "corsets" },
                { label: "Mesh", slug: "mesh" },
                { label: "Leather", slug: "leather" },
                { label: "Sale", slug: "sale" },
              ]}
            />
            <FooterCol
              title="House"
              items={[
                { label: "About" },
                { label: "Campaign" },
                { label: "Film" },
                { label: "Contact" },
                { label: "Press" },
              ]}
            />
          </div>
          <div className="mt-16 pt-6 border-t border-hairline flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="font-mono-label text-muted-foreground">
              © 2026 NOKTURN — All rights reserved. Returns · Shipping · Impressum · FAQ · Privacy
            </div>
            <a href="#" aria-label="Instagram" className="hover:text-accent transition">
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>
        </footer>
      </main>

      {/* Overlays */}
      <MegaMenu open={menu} onClose={() => setMenu(false)} />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <FavoritesDrawer open={favs} items={favList} onClose={() => setFavs(false)} onRemove={(p) => setFavList((f) => f.filter((x) => x.name !== p.name))} />
      <BagDrawer open={bag} items={cart} onClose={() => setBag(false)} onRemove={(i) => setCart((c) => c.filter((_, idx) => idx !== i))} />
      {cookies && <CookieBanner onDone={() => setCookies(false)} />}
      {newsletter && <NewsletterModal onClose={() => setNewsletter(false)} />}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] bracket-cta-solid pointer-events-none animate-in fade-in">
          [ {toast.toUpperCase()} ]
        </div>
      )}
    </>
  );
}

/* ---------------- spotlight ---------------- */

function SpotlightBlock({ image, reverse, eyebrow, title, body, count, cta }:{
  image: string; reverse: boolean; eyebrow: string; title: string; body: string; count: number; cta: string;
}) {
  return (
    <div className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center px-5 md:px-10 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <img src={image} alt="" width={1400} height={1600} loading="lazy"
             className="h-full w-full object-cover" />
      </div>
      <div className="max-w-lg">
        <div className="font-mono-label text-muted-foreground mb-4">{eyebrow}</div>
        <h3 className="font-display text-4xl md:text-6xl leading-[0.95]">{title}</h3>
        <p className="mt-6 text-muted-foreground">{body}</p>
        <div className="mt-8 flex items-center gap-6">
          <a href="#" className="bracket-cta">{cta}</a>
          <span className="font-mono-label text-muted-foreground">[ {count} pieces ]</span>
        </div>
      </div>
    </div>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; slug?: string }[];
}) {
  return (
    <div>
      <div className="font-mono-label text-muted-foreground mb-4">{title}</div>
      <ul className="space-y-2 text-sm">
        {items.map((i) =>
          i.slug ? (
            <li key={i.label}>
              <Link
                to="/shop/$category"
                params={{ category: i.slug }}
                className="hover:text-accent transition"
              >
                {i.label}
              </Link>
            </li>
          ) : (
            <li key={i.label}>
              <a href="#" className="hover:text-accent transition">{i.label}</a>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

/* ---------------- overlays ---------------- */

function MegaMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [hover, setHover] = useState(0);
  const active = MEGA_CATS[hover];
  const thumbs = [p1, p2, p3, p4, p5];
  return (
    <div className={`fixed inset-0 z-50 transition duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
      <div className="absolute inset-0 bg-ink grain-overlay" />
      <div className="relative z-10 h-full grid md:grid-cols-[1fr_1.2fr]">
        <div className="p-8 md:p-12 flex flex-col">
          <div className="flex items-center justify-between mb-10">
            <div className="font-mono-label text-muted-foreground">[ MENU ]</div>
            <button onClick={onClose} className="hover:text-accent"><X className="w-5 h-5" strokeWidth={1.5} /></button>
          </div>
          <ul className="flex-1 flex flex-col justify-center gap-2 md:gap-4 overflow-y-auto">
            {MEGA_CATS.map((c, i) => {
              const locked = c.locked;
              const cls = `flex items-baseline justify-between font-display text-4xl md:text-6xl transition ${
                locked
                  ? "opacity-30 pointer-events-none italic font-normal"
                  : hover === i
                  ? "text-accent"
                  : "hover:text-accent"
              }`;
              return (
                <li key={c.name} onMouseEnter={() => !locked && setHover(i)}>
                  {locked ? (
                    <span className={cls}>
                      <span>{c.name}</span>
                    </span>
                  ) : (
                    <Link
                      to="/shop/$category"
                      params={{ category: c.slug }}
                      onClick={onClose}
                      className={cls}
                    >
                      <span>{c.name}</span>
                      <span className="font-mono-label opacity-60">[ {c.count} ]</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative hidden md:block overflow-hidden">
          <img key={active.name} src={thumbs[hover % thumbs.length]} alt=""
               className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-700" />
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-x-8 bottom-8 grid grid-cols-5 gap-2">
            {thumbs.map((t, i) => (
              <div key={i} className="aspect-[3/4] overflow-hidden">
                <img src={t} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          <div className="absolute top-8 left-8 font-display text-4xl">{active.name}</div>
        </div>
      </div>
    </div>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const results = q.trim() ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <div className={`fixed inset-0 z-50 bg-ink/95 backdrop-blur-md transition ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
      <div className="max-w-4xl mx-auto pt-24 px-5 md:px-10">
        <div className="flex items-center gap-4 border-b border-hairline pb-3">
          <Search className="w-5 h-5" strokeWidth={1.5} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)}
                 placeholder="Search velvet, mesh, corsets…"
                 className="flex-1 bg-transparent text-2xl md:text-4xl font-display outline-none placeholder:text-muted-foreground" />
          <button onClick={onClose} className="hover:text-accent"><X className="w-5 h-5" strokeWidth={1.5} /></button>
        </div>

        {!q && (
          <div className="mt-10">
            <div className="font-mono-label text-muted-foreground mb-4">[ POPULAR ]</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PRODUCTS.slice(0, 4).map((p, i) => (
                <a href="#" key={i} className="group">
                  <div className="aspect-[3/4] overflow-hidden bg-card">
                    <img src={p.image} alt="" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="mt-2 text-sm">{p.name}</div>
                </a>
              ))}
            </div>
          </div>
        )}
        {q && results.length === 0 && (
          <div className="mt-16 text-center">
            <div className="font-display text-5xl">No matches.</div>
            <p className="mt-3 text-muted-foreground">Check your spelling or try a broader word — "corset", "mesh", "dress".</p>
          </div>
        )}
        {q && results.length > 0 && (
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {results.map((p, i) => (
              <a key={i} href="#" className="group">
                <div className="aspect-[3/4] overflow-hidden bg-card">
                  <img src={p.image} alt="" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="mt-2 text-sm">{p.name}</div>
                <div className="font-mono text-xs tabular-nums text-muted-foreground">{eur(p.price)}</div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-40 bg-ink/70 transition ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} />
      <aside className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-background border-l border-hairline transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-6 h-16 border-b border-hairline">
          <div className="font-mono-label">[ {title} ]</div>
          <button onClick={onClose} className="hover:text-accent"><X className="w-5 h-5" strokeWidth={1.5} /></button>
        </div>
        <div className="h-[calc(100%-4rem)] overflow-y-auto">{children}</div>
      </aside>
    </>
  );
}

function FavoritesDrawer({ open, onClose, items, onRemove }: { open: boolean; onClose: () => void; items: Product[]; onRemove: (p: Product) => void }) {
  return (
    <Drawer open={open} onClose={onClose} title={`FAVORITES — ${items.length}`}>
      {items.length === 0 ? (
        <div className="p-8 text-center">
          <div className="font-display text-3xl mt-8">Nothing saved yet.</div>
          <p className="mt-3 text-muted-foreground text-sm">Tap the heart on anything you're falling for. We'll keep it here.</p>
        </div>
      ) : (
        <div className="p-6 space-y-4">
          {items.map((p) => (
            <div key={p.name} className="flex gap-4">
              <img src={p.image} alt="" className="w-20 aspect-[3/4] object-cover" />
              <div className="flex-1 min-w-0">
                <div className="font-mono-label text-muted-foreground">{p.collection}</div>
                <div className="text-sm truncate">{p.name}</div>
                <div className="font-mono text-xs tabular-nums">{eur(p.price)}</div>
              </div>
              <button onClick={() => onRemove(p)} className="text-muted-foreground hover:text-accent"><X className="w-4 h-4" /></button>
            </div>
          ))}
          <div className="pt-6 border-t border-hairline">
            <div className="font-mono-label text-muted-foreground mb-3">[ YOU MAY ALSO LIKE ]</div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {PRODUCTS.slice(0, 4).map((p, i) => (
                <img key={i} src={p.image} alt="" className="w-24 aspect-[3/4] object-cover shrink-0" />
              ))}
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
}

function BagDrawer({ open, onClose, items, onRemove }: { open: boolean; onClose: () => void; items: Product[]; onRemove: (i: number) => void }) {
  const subtotal = items.reduce((s, p) => s + p.price, 0);
  return (
    <Drawer open={open} onClose={onClose} title={`BAG — ${items.length}`}>
      {items.length === 0 ? (
        <div className="p-8 text-center">
          <div className="font-display text-3xl mt-8">Your bag is empty.</div>
          <p className="mt-3 text-muted-foreground text-sm">Come back with something to wear.</p>
          <button onClick={onClose} className="mt-6 bracket-cta">[ CONTINUE SHOPPING ]</button>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          <div className="flex-1 p-6 space-y-4">
            {items.map((p, i) => (
              <div key={i} className="flex gap-4">
                <img src={p.image} alt="" className="w-20 aspect-[3/4] object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-mono-label text-muted-foreground">{p.collection}</div>
                  <div className="text-sm truncate">{p.name}</div>
                  <div className="mt-1 font-mono text-xs tabular-nums">{eur(p.price)}</div>
                  <div className="mt-2 inline-flex items-center border border-hairline">
                    <button className="p-1.5 hover:text-accent"><Minus className="w-3 h-3" /></button>
                    <span className="px-3 font-mono text-xs">1</span>
                    <button className="p-1.5 hover:text-accent"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
                <button onClick={() => onRemove(i)} className="text-muted-foreground hover:text-accent"><X className="w-4 h-4" /></button>
              </div>
            ))}
            <div className="pt-6 border-t border-hairline">
              <div className="font-mono-label text-muted-foreground mb-3">[ COMPLETE THE LOOK ]</div>
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {PRODUCTS.slice(1, 5).map((p, i) => (
                  <img key={i} src={p.image} alt="" className="w-24 aspect-[3/4] object-cover shrink-0" />
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-hairline p-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-mono tabular-nums">{eur(subtotal)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Tax, shipping and discounts calculated at checkout.</p>
            <button className="w-full bracket-cta-solid justify-center">[ CHECKOUT &rarr; ]</button>
          </div>
        </div>
      )}
    </Drawer>
  );
}

function CookieBanner({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState({ functional: true, analytics: false, marketing: false });
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[60] bg-card border border-hairline p-5">
      <div className="font-mono-label text-muted-foreground mb-2">[ COOKIES ]</div>
      <p className="text-sm">
        We use cookies to remember your <span className="font-display text-lg">SIZE</span>, your <span className="font-display text-lg">TASTE</span>,
        and how you found us. You choose which.
      </p>
      {open && (
        <div className="mt-4 space-y-2 text-sm">
          <Row label="Strictly Necessary" locked />
          <Row label="Functional" checked={prefs.functional} onChange={(v) => setPrefs({ ...prefs, functional: v })} />
          <Row label="Analytics" checked={prefs.analytics} onChange={(v) => setPrefs({ ...prefs, analytics: v })} />
          <Row label="Marketing" checked={prefs.marketing} onChange={(v) => setPrefs({ ...prefs, marketing: v })} />
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={onDone} className="bracket-cta-solid text-xs px-4 py-2">[ ACCEPT ]</button>
        <button onClick={onDone} className="bracket-cta text-xs px-4 py-2">[ REJECT ]</button>
        <button onClick={() => setOpen((o) => !o)} className="font-mono-label text-muted-foreground hover:text-accent ml-auto">
          {open ? "Hide" : "Settings"}
        </button>
      </div>
    </div>
  );
}

function Row({ label, checked, onChange, locked }: { label: string; checked?: boolean; onChange?: (v: boolean) => void; locked?: boolean }) {
  return (
    <label className="flex items-center justify-between border-t border-hairline pt-2">
      <span>{label}</span>
      <span className={`w-9 h-5 rounded-full border border-hairline relative transition ${locked || checked ? "bg-accent" : "bg-transparent"}`}
            onClick={() => !locked && onChange?.(!checked)}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-bone transition-all ${locked || checked ? "left-4" : "left-0.5"}`} />
      </span>
    </label>
  );
}

function NewsletterModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="fixed inset-0 z-[60] bg-ink/80 backdrop-blur-sm grid place-items-center p-5 animate-in fade-in">
      <div className="relative bg-background border border-hairline max-w-lg w-full p-8 md:p-10 grain-overlay">
        <button onClick={onClose} className="absolute top-4 right-4 hover:text-accent"><X className="w-5 h-5" strokeWidth={1.5} /></button>
        <div className="font-mono-label text-muted-foreground">[ FIRST DROP DISCOUNT ]</div>
        <h3 className="font-display text-4xl md:text-5xl mt-4 leading-none">
          Take <span className="text-accent">−15%</span><br/>on your first piece.
        </h3>
        <p className="mt-4 text-muted-foreground text-sm">Early looks, campaign drops, private sales. No noise.</p>
        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 flex border border-hairline">
            <input required type="email" placeholder="your@email"
                   className="flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground" />
            <button className="bracket-cta-solid border-0">[ JOIN ]</button>
          </form>
        ) : (
          <div className="mt-6 font-mono-label text-accent">[ WELCOME. CHECK YOUR INBOX. ]</div>
        )}
      </div>
    </div>
  );
}
