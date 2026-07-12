import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import campaign from "@/assets/campaign.jpg";
import collectionWitch from "@/assets/collection-witch.jpg";
import collectionMetal from "@/assets/collection-metal.jpg";

export type Product = {
  name: string;
  price: number;
  collection: string;
  sizes: string[];
  badge?: string;
  image: string;
  categories: string[];
};

export const PRODUCTS: Product[] = [
  { name: "Velvet Corset", price: 398.99, collection: "WITCH", sizes: ["S", "M", "L"], badge: "Best seller", image: p1, categories: ["corsets", "new-drop"] },
  { name: "Mesh Bodysuit", price: 189.0, collection: "SS_'25", sizes: ["XS", "S", "M"], image: p2, categories: ["mesh", "new-drop"] },
  { name: "Buckle Mini Skirt", price: 249.5, collection: "REBEL", sizes: ["S", "M", "L", "XL"], badge: "Best seller", image: p3, categories: ["leather", "new-drop"] },
  { name: "Oversized Blazer", price: 538.99, collection: "SS_'25", sizes: ["S", "M", "L"], image: p4, categories: ["tailoring", "coats", "new-drop"] },
  { name: "Chrome Slip Dress", price: 429.0, collection: "METAL", sizes: ["S", "M"], badge: "New drop", image: p5, categories: ["metallics", "dresses", "new-drop"] },
  { name: "Velvet Corset — Long", price: 448.99, collection: "WITCH", sizes: ["S", "M", "L"], image: p1, categories: ["corsets", "dresses"] },
  { name: "Mesh Turtleneck", price: 179.0, collection: "SS_'25", sizes: ["XS", "S", "M"], badge: "Best seller", image: p2, categories: ["mesh"] },
];

export type CategoryInfo = { name: string; slug: string; count: number; image: string };

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Rail on the homepage
export const CATEGORIES: CategoryInfo[] = [
  { name: "Corsets", slug: "corsets", count: 12, image: p1 },
  { name: "Mesh", slug: "mesh", count: 18, image: p2 },
  { name: "Leather", slug: "leather", count: 9, image: p3 },
  { name: "Tailoring", slug: "tailoring", count: 14, image: p4 },
  { name: "Metallics", slug: "metallics", count: 7, image: p5 },
  { name: "Coats", slug: "coats", count: 11, image: campaign },
  { name: "Dresses", slug: "dresses", count: 22, image: collectionWitch },
  { name: "Accessories", slug: "accessories", count: 16, image: collectionMetal },
];

export type MegaCategory = { name: string; slug: string; count: number; locked?: boolean };

export const MEGA_CATS: MegaCategory[] = [
  { name: "New Drop", slug: "new-drop", count: 24 },
  { name: "Dresses", slug: "dresses", count: 22 },
  { name: "Corsets", slug: "corsets", count: 12 },
  { name: "Mesh", slug: "mesh", count: 18 },
  { name: "Leather", slug: "leather", count: 9 },
  { name: "Tailoring", slug: "tailoring", count: 14 },
  { name: "Coats", slug: "coats", count: 11 },
  { name: "Metallics", slug: "metallics", count: 7 },
  { name: "Accessories", slug: "accessories", count: 16 },
  { name: "Sale", slug: "sale", count: 6 },
  { name: "Archive '24 — coming soon", slug: "archive-24", count: 0, locked: true },
];

export const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export function getCategoryBySlug(slug: string): { name: string; count: number } | null {
  const mega = MEGA_CATS.find((c) => c.slug === slug && !c.locked);
  if (mega) return { name: mega.name, count: mega.count };
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (cat) return { name: cat.name, count: cat.count };
  return null;
}

export function getProductsByCategory(slug: string): Product[] {
  if (slug === "sale") return [];
  return PRODUCTS.filter((p) => p.categories.includes(slug));
}
