import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import {
  getCategoryBySlug,
  getProductsByCategory,
  type Product,
} from "@/lib/shop";

export const Route = createFileRoute("/shop/$category")({
  loader: ({ params }) => {
    const info = getCategoryBySlug(params.category);
    if (!info) throw notFound();
    return {
      slug: params.category,
      name: info.name,
      count: info.count,
    };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — NOKTURN` },
          {
            name: "description",
            content: `Shop ${loaderData.name} at NOKTURN — ${loaderData.count} pieces from our dark-glam wardrobe.`,
          },
          { property: "og:title", content: `${loaderData.name} — NOKTURN` },
          {
            property: "og:description",
            content: `${loaderData.count} pieces. Softly ferocious. Elegantly undone.`,
          },
        ]
      : [
          { title: "Category — NOKTURN" },
          { name: "robots", content: "noindex" },
        ],
  }),
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
});

function CategoryNotFound() {
  return (
    <div className="min-h-screen bg-background text-bone flex items-center justify-center px-5">
      <div className="max-w-md text-center">
        <div className="font-mono-label text-muted-foreground">[ 404 ]</div>
        <h1 className="font-display text-6xl mt-4">No such rail</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          That category isn't part of the collection.
        </p>
        <div className="mt-8">
          <Link to="/" className="bracket-cta">[ RETURN HOME ]</Link>
        </div>
      </div>
    </div>
  );
}

function CategoryPage() {
  const { slug, name, count } = Route.useLoaderData();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setItems(getProductsByCategory(slug));
      setLoading(false);
    }, 350);
    return () => clearTimeout(t);
  }, [slug]);

  return (
    <main className="min-h-screen bg-background text-bone grain-overlay">
      {/* header bar */}
      <div className="border-b border-hairline">
        <div className="px-5 md:px-10 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="font-mono-label hover:text-accent transition inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>[ HOME ]</span>
          </Link>
          <div className="font-display text-2xl md:text-3xl tracking-tight">NOKTURN</div>
          <div className="font-mono-label text-muted-foreground hidden sm:block">
            [ SHOP / {name.toUpperCase()} ]
          </div>
        </div>
      </div>

      {/* category header */}
      <section className="px-5 md:px-10 pt-16 md:pt-24 pb-10">
        <div className="font-mono-label text-muted-foreground mb-4">
          [ CATEGORY ] &nbsp;— &nbsp; {count} {count === 1 ? "PIECE" : "PIECES"}
        </div>
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <h1 className="font-display text-6xl md:text-9xl leading-[0.85]">{name}</h1>
          <div className="font-mono-label text-muted-foreground">
            [ {String(count).padStart(2, "0")} ]
          </div>
        </div>
      </section>

      {/* grid / states */}
      <section className="px-5 md:px-10 pb-24 md:pb-32">
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-card" />
                <div className="mt-4 h-3 w-24 bg-card" />
                <div className="mt-2 h-3 w-40 bg-card" />
              </div>
            ))}
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="border border-hairline py-24 md:py-32 text-center">
            <div className="font-mono-label text-muted-foreground">[ EMPTY RAIL ]</div>
            <h2 className="font-display text-5xl md:text-7xl mt-4">Nothing here yet.</h2>
            <p className="mt-4 max-w-md mx-auto text-sm text-muted-foreground">
              This category is still in the atelier. Come back soon — or drift
              through the rest of the collection.
            </p>
            <div className="mt-10">
              <Link to="/" className="bracket-cta-solid">[ BACK TO HOMEPAGE ]</Link>
            </div>
          </div>
        )}

        {!loading && items.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-14">
            {items.map((p, i) => (
              <ProductCard
                key={i}
                p={p}
                onFav={() => {}}
                onBag={() => {}}
                className="w-full"
              />
            ))}
          </div>
        )}
      </section>

      <footer className="border-t border-hairline py-10 px-5 md:px-10 font-mono-label text-muted-foreground flex flex-wrap items-center justify-between gap-4">
        <span>© 2026 NOKTURN — {name.toUpperCase()}</span>
        <Link to="/" className="hover:text-accent transition">[ ← HOME ]</Link>
      </footer>
    </main>
  );
}
