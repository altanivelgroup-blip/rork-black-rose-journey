import type { Artwork } from "./types";

/**
 * First Edition Collector Gallery.
 *
 * Featured artwork of the First Edition — each entry references the same
 * official production file installed in the Journey (no duplication).
 * Swap `image` urls to update the gallery without touching layout.
 * `printAvailable` reserves space for future print sales.
 */
export const galleryArtworks: Artwork[] = [
  {
    id: "all-women",
    title: "All Women",
    caption: "The first petal — every woman, every story, one bloom.",
    image: "/assets/art/all-women.png",
    printAvailable: false,
  },
  {
    id: "first-fruit",
    title: "First Fruit",
    caption: "The seed of the descent — where the journey takes root.",
    image: "/assets/art/first-fruit.png",
    printAvailable: false,
  },
  {
    id: "window-of-my-prison-cell",
    title: "Window of My Prison Cell",
    caption: "Light through iron — memory framed by the remembrance.",
    image: "/assets/art/window-of-my-prison-cell.png",
    printAvailable: false,
  },
  {
    id: "black-man-total-body",
    title: "Black Man · Total Body",
    caption: "The whole self, gilded — nothing missing, nothing broken.",
    image: "/assets/art/black-man-total-body.png",
    printAvailable: false,
  },
  {
    id: "can-not-kill-me",
    title: "Can Not Kill Me",
    caption: "The spirit that outlives every chain — the awakening made flesh.",
    image: "/assets/art/can-not-kill-me.png",
    printAvailable: false,
  },
  {
    id: "success",
    title: "Success",
    caption: "Wake up another successful day — the summit claimed in gold.",
    image: "/assets/art/success.png",
    printAvailable: false,
  },
  {
    id: "the-legend-black-rose",
    title: "The Legend Black Rose",
    caption: "The finale — every petal accounted for, the bloom complete.",
    image: "/assets/art/the-legend-black-rose.png",
    printAvailable: false,
  },
];
