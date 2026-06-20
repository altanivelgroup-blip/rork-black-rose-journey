import type { Artwork } from "./types";

/**
 * Gallery artwork. Swap `image` urls to update the gallery without touching
 * layout. `printAvailable` reserves space for future print sales.
 */
export const galleryArtworks: Artwork[] = [
  {
    id: "g-1",
    title: "Eternal Rose",
    caption: "Gold leaf on cosmic black — the bloom that does not wither.",
    image: "/assets/art/gallery-1.png",
    printAvailable: false,
  },
  {
    id: "g-2",
    title: "The Ocean Remembers",
    caption: "Deep cosmic blue tides folding over a gilded shore.",
    image: "/assets/art/gallery-2.png",
    printAvailable: false,
  },
  {
    id: "g-3",
    title: "Ebony Queen",
    caption: "A crown of thorns turned to a crown of light.",
    image: "/assets/art/gallery-3.png",
    printAvailable: false,
  },
  {
    id: "g-4",
    title: "Horizon",
    caption: "The line where the dark surrenders to gold.",
    image: "/assets/art/gallery-4.png",
    printAvailable: false,
  },
  {
    id: "g-5",
    title: "Ash & Ember",
    caption: "Petals dissolving into rising sparks.",
    image: "/assets/art/gallery-5.png",
    printAvailable: false,
  },
  {
    id: "g-6",
    title: "Gilded Wound",
    caption: "Kintsugi of the heart — broken, then golden.",
    image: "/assets/art/gallery-6.png",
    printAvailable: false,
  },
];
