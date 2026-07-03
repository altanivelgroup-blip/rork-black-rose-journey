import type {
  Act,
  CollectorContent,
  CollectorEdition,
  EditionCertificate,
  MuseumPrint,
  Poem,
  Product,
} from "./types";

/**
 * EDITION II — STRUCTURE ONLY. HIDDEN.
 *
 * The complete Edition II scaffold, mirroring the Edition I production
 * architecture exactly: Journey (Acts → Chapters), Collector Gallery,
 * Founder's Collection, Collector Certificates, and Collector Information.
 *
 * Every section is intentionally EMPTY — no titles, artwork, poems, prices,
 * or merchandise exist here. Nothing in this file can render on the public
 * website because Edition II's status remains "hidden" in the registry
 * (see editions.ts) and only released editions are ever exported.
 *
 * INSTALLATION PROCESS (no rebuild required):
 *   1. Journey — fill each reserved chapter below with its title, subtitle,
 *      and heroArtwork path (same `chapter()` format as journey.ts), and give
 *      each act its title/description/cover.
 *   2. Collector Gallery — add Artwork entries to `editionTwoGallery`
 *      (same shape as gallery.ts). Collector Editions and Museum Prints
 *      derive from the gallery automatically at release time.
 *   3. Founder's Collection — add Product entries to
 *      `editionTwoFounderCollection` (same shape as collection.ts).
 *   4. Collector Information / Certificates — fill in the headline, notes,
 *      information sections, and certificate description.
 *   5. Flip Edition II's `status` to "live" in editions.ts. Done.
 */

/** A reserved, contentless chapter slot awaiting future artwork + poem. */
function reservedChapter(id: string): Poem {
  return {
    id,
    title: "",
    subtitle: "",
    stanzas: [],
    artwork: null,
    heroArtwork: null,
    narrationUrl: null,
    motionUrl: null,
  };
}

/**
 * Edition II Journey — all Acts and reserved Chapter slots.
 * Mirrors the Edition I act structure (Act I, Act II, Act III, Finale).
 * Chapter slots can be added or removed freely during installation.
 */
export const editionTwoActs: Act[] = [
  {
    id: "ii-act-i",
    label: "Act I",
    title: "",
    description: "",
    cover: null,
    poems: [
      reservedChapter("ii-act-i-chapter-1"),
      reservedChapter("ii-act-i-chapter-2"),
      reservedChapter("ii-act-i-chapter-3"),
      reservedChapter("ii-act-i-chapter-4"),
      reservedChapter("ii-act-i-chapter-5"),
    ],
  },
  {
    id: "ii-act-ii",
    label: "Act II",
    title: "",
    description: "",
    cover: null,
    poems: [
      reservedChapter("ii-act-ii-chapter-1"),
      reservedChapter("ii-act-ii-chapter-2"),
      reservedChapter("ii-act-ii-chapter-3"),
      reservedChapter("ii-act-ii-chapter-4"),
    ],
  },
  {
    id: "ii-act-iii",
    label: "Act III",
    title: "",
    description: "",
    cover: null,
    poems: [
      reservedChapter("ii-act-iii-chapter-1"),
      reservedChapter("ii-act-iii-chapter-2"),
      reservedChapter("ii-act-iii-chapter-3"),
    ],
  },
  {
    id: "ii-finale",
    label: "Finale",
    title: "",
    description: "",
    cover: null,
    poems: [reservedChapter("ii-finale-chapter-1")],
  },
];

/**
 * Edition II Collector Gallery — empty until future artwork is installed.
 * Same Artwork shape as the Edition I gallery (gallery.ts).
 */
export const editionTwoGallery: import("./types").Artwork[] = [];

/**
 * Edition II Collector Editions — derived from the gallery, exactly like
 * Edition I. Empty gallery → empty collector editions. When artwork is
 * installed, each piece automatically receives its collector edition slot.
 */
export const editionTwoCollectorEditions: CollectorEdition[] =
  editionTwoGallery.map((artwork) => ({
    id: `ce-ii-${artwork.id}`,
    artworkId: artwork.id,
    name: "",
    editionSize: 50,
    productId: null,
    price: null,
    available: false,
    certificate: {
      included: true,
      individuallyNumbered: true,
      description: "",
    },
  }));

/**
 * Edition II Museum Prints — derived from the gallery, exactly like
 * Edition I. Empty until artwork is installed.
 */
export const editionTwoMuseumPrints: MuseumPrint[] = editionTwoGallery.map(
  (artwork) => ({
    id: `mp-ii-${artwork.id}`,
    artworkId: artwork.id,
    name: "",
    specification: "",
    productId: null,
    price: null,
    available: false,
  }),
);

/**
 * Edition II Founder's Collection — empty until future merchandise is
 * installed. Same Product shape as the Edition I collection (collection.ts).
 * No product ids, prices, or inventory exist here.
 */
export const editionTwoFounderCollection: Product[] = [];

/**
 * Edition II Collector Information — structure in place, content empty.
 * Fill headline, notes, and information sections at installation.
 */
export const editionTwoCollectorContent: CollectorContent = {
  headline: "",
  notes: [],
  information: [
    { id: "ii-authenticity", title: "", body: "" },
    { id: "ii-numbering", title: "", body: "" },
    { id: "ii-provenance", title: "", body: "" },
  ],
};

/**
 * Edition II Collector Certificate — same certificate guarantees as
 * Edition I (included, individually numbered); description installed later.
 */
export const editionTwoCertificate: EditionCertificate = {
  included: true,
  individuallyNumbered: true,
  description: "",
};
