import type { Product, StoreCategory } from "./types";
import { founderProducts } from "./collection";

/**
 * Store architecture. Categories + products only — no payment connected.
 * Structured so a real checkout (e.g. Stripe) can be wired in later.
 */
export const storeCategories: StoreCategory[] = [
  {
    id: "books",
    name: "Books",
    description: "The Black Rose in print — the words that began the journey.",
  },
  {
    id: "digital",
    name: "Digital Experience",
    description: "Access keys to the Remastered Visual Edition and future premium chapters.",
  },
  {
    id: "prints",
    name: "Art Prints",
    description: "Museum-grade gold-and-black prints from the gallery.",
  },
  {
    id: "apparel",
    name: "Apparel",
    description: "The Founder's Collection — wearable pieces of the mythology.",
  },
];

export const storeProducts: Product[] = [
  {
    id: "black-rose-book",
    name: "Black Rose — Remastered",
    tagline: "The complete remastered text.",
    description:
      "The full poetic journey across four acts, in a collectible hardcover edition with gold-foil detailing.",
    price: "$45",
    image: "/assets/black-rose-cover.png",
    category: "books",
  },
  {
    id: "digital-edition-key",
    name: "Visual Edition Access",
    tagline: "Enter the living art book.",
    description:
      "Lifetime access to the digital Remastered Visual Edition, including future motion artwork and narration drops.",
    price: "$25",
    image: "/assets/art/finale.png",
    category: "digital",
  },
  {
    id: "eternal-rose-print",
    name: "Eternal Rose — Fine Art Print",
    tagline: "Gold leaf on cosmic black.",
    description:
      "Giclée print on archival cotton paper. Reserved for the future print release.",
    price: "$80",
    image: "/assets/art/gallery-1.png",
    category: "prints",
  },
  ...founderProducts,
];

export function productsByCategory(categoryId: string): Product[] {
  return storeProducts.filter((p) => p.category === categoryId);
}
