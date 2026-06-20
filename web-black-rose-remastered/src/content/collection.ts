import type { Product } from "./types";

/**
 * Founder's Collection — Collection 001.
 * Placeholder products. Add `image`, real `price` and copy to update.
 */
export const founderProducts: Product[] = [
  {
    id: "eternal-rose-hoodie",
    name: "Eternal Rose Hoodie",
    tagline: "The bloom that does not wither.",
    description:
      "Heavyweight black hoodie with a gold-foil eternal rose across the back. A wearable talisman from the Remastered Visual Edition.",
    price: "$120",
    image: "/assets/products/eternal-rose.png",
    category: "apparel",
  },
  {
    id: "black-is-not-evil-hoodie",
    name: "Black Is Not Evil Hoodie",
    tagline: "Reclaiming the dark.",
    description:
      "A statement piece. Embroidered gold lettering on deep black — worn as a quiet act of defiance and grace.",
    price: "$120",
    image: "/assets/products/black-is-not-evil.png",
    category: "apparel",
  },
  {
    id: "ocean-remembers-hoodie",
    name: "Ocean Remembers Hoodie",
    tagline: "Tides of cosmic blue.",
    description:
      "Deep blue gradient print inspired by Act II. The ocean remembers everything the rose forgot.",
    price: "$120",
    image: "/assets/products/ocean-remembers.png",
    category: "apparel",
  },
  {
    id: "horizon-hoodie",
    name: "Horizon Hoodie",
    tagline: "Where dark surrenders to gold.",
    description:
      "A minimalist gold horizon line across midnight cotton. The threshold between night and becoming.",
    price: "$115",
    image: "/assets/products/horizon.png",
    category: "apparel",
  },
  {
    id: "ebony-queen-hoodie",
    name: "Ebony Queen Hoodie",
    tagline: "A crown of light.",
    description:
      "Crowned silhouette in gold thread. For those who turned their thorns into a diadem.",
    price: "$125",
    image: "/assets/products/ebony-queen.png",
    category: "apparel",
  },
];

export function getProduct(id: string): Product | undefined {
  return founderProducts.find((p) => p.id === id);
}
