import type {
  Artwork,
  CollectorEdition,
  Edition,
  EditionId,
  MuseumPrint,
} from "./types";
import { acts } from "./journey";
import { galleryArtworks } from "./gallery";
import { founderProducts } from "./collection";
import {
  editionTwoActs,
  editionTwoCertificate,
  editionTwoCollectorContent,
  editionTwoCollectorEditions,
  editionTwoFounderCollection,
  editionTwoGallery,
  editionTwoMuseumPrints,
} from "./edition-two";

/**
 * Edition Foundation — one production website, multiple Limited Editions.
 *
 * Each edition owns its complete content set (journey, acts, chapters,
 * artwork, poems, merchandise, collector content, certificates) while
 * reusing the exact same pages, components, routes, and store system.
 *
 * RELEASE PROCESS (no rebuild required):
 *   1. Fill in the hidden edition's `journey`, `gallery`, `merchandise`,
 *      `collector`, and `certificate` content below.
 *   2. Flip its `status` from "hidden" to "live".
 *   That is the entire release. Nothing else changes.
 *
 * SECURITY:
 *   - `editionRegistry` is private to this module. It is never exported.
 *   - Only `releasedEditions` / `getReleasedEdition` are public, and they
 *     filter out every edition whose status is not "live".
 *   - Hidden editions ship as EMPTY scaffolds — no titles, artwork, poems,
 *     or merchandise exist in the bundle, so nothing can leak into
 *     navigation, search, or the store even by accident.
 */

/**
 * Edition I — Collector Editions.
 * Pure reference structures: each entry points at an existing gallery
 * Artwork by `artworkId`. Nothing goes on sale until `available` flips
 * and a `productId` links an existing store product — checkout untouched.
 */
const editionOneCollectorEditions: CollectorEdition[] = galleryArtworks.map(
  (artwork) => ({
    id: `ce-${artwork.id}`,
    artworkId: artwork.id,
    name: `${artwork.title} — Collector Edition`,
    editionSize: 50,
    productId: null,
    price: null,
    available: false,
    certificate: {
      included: true,
      individuallyNumbered: true,
      description:
        "Hand-numbered collector piece with a signed Certificate of Authenticity.",
    },
  }),
);

/**
 * Edition I — Museum Prints.
 * References the First Edition featured artwork by id. All prints are
 * reserved structures awaiting the future print release — a `productId`
 * will link an existing store product when each print goes on sale.
 */
const editionOneMuseumPrints: MuseumPrint[] = galleryArtworks.map(
  (artwork) => ({
    id: `mp-${artwork.id}`,
    artworkId: artwork.id,
    name: `${artwork.title} — Museum Print`,
    specification: "Giclée on archival cotton paper, museum-grade pigment inks",
    productId: null,
    price: null,
    available: false,
  }),
);

/**
 * Edition I — the current live experience.
 * References the existing journey, gallery, and Founder's Collection
 * directly (no duplication). `journey.ts` remains the source of truth.
 */
const editionOne: Edition = {
  id: "edition-i",
  number: 1,
  label: "Edition I",
  title: "Black Rose — Remastered Visual Edition",
  status: "live",
  journey: acts,
  gallery: galleryArtworks,
  collectorEditions: editionOneCollectorEditions,
  museumPrints: editionOneMuseumPrints,
  merchandise: founderProducts,
  collector: {
    headline: "Founder Collection — Limited Release",
    notes: [
      "Individually Numbered",
      "Certificate of Authenticity Included",
      "Once Sold Out — Never Produced Again",
    ],
    information: [
      {
        id: "authenticity",
        title: "Certificate of Authenticity",
        body: "Every collector piece ships with a signed, individually numbered Certificate of Authenticity documenting its edition and place in the run.",
      },
      {
        id: "numbering",
        title: "Individual Numbering",
        body: "Each piece is hand-numbered. Once an edition sells out, it is never produced again.",
      },
      {
        id: "provenance",
        title: "Provenance",
        body: "All artwork originates from the Black Rose Remastered Visual Edition — the first edition of the collection.",
      },
    ],
  },
  certificate: {
    included: true,
    individuallyNumbered: true,
    description:
      "Each Founder Collection piece is individually numbered and accompanied by a Certificate of Authenticity.",
  },
};

/**
 * Edition II — HIDDEN. Complete structural foundation, zero content.
 * Its full structure (Acts, Chapters, Collector Gallery, Founder's
 * Collection, Certificates, Collector Information) lives in
 * edition-two.ts. Install content there, then set status to "live".
 */
const editionTwo: Edition = {
  id: "edition-ii",
  number: 2,
  label: "Edition II",
  title: "",
  status: "hidden",
  journey: editionTwoActs,
  gallery: editionTwoGallery,
  collectorEditions: editionTwoCollectorEditions,
  museumPrints: editionTwoMuseumPrints,
  merchandise: editionTwoFounderCollection,
  collector: editionTwoCollectorContent,
  certificate: editionTwoCertificate,
};

/**
 * Edition III — HIDDEN. Empty scaffold awaiting content.
 * Add its acts/chapters/artwork/poems/merchandise here when ready,
 * then set status to "live" to release.
 */
const editionThree: Edition = {
  id: "edition-iii",
  number: 3,
  label: "Edition III",
  title: "",
  status: "hidden",
  journey: [],
  gallery: [],
  collectorEditions: [],
  museumPrints: [],
  merchandise: [],
  collector: { headline: "", notes: [] },
  certificate: { included: true, individuallyNumbered: true, description: "" },
};

/** Private full registry — NEVER export this. */
const editionRegistry: Edition[] = [editionOne, editionTwo, editionThree];

/**
 * Every publicly released edition, in order.
 * This is the ONLY collection pages/navigation/search may consume.
 */
export const releasedEditions: Edition[] = editionRegistry.filter(
  (edition) => edition.status === "live",
);

/** The primary live edition powering the current experience. */
export const liveEdition: Edition = editionOne;

/**
 * Look up an edition by id. Returns undefined for hidden or unknown
 * editions, so hidden content is unreachable from any public surface.
 */
export function getReleasedEdition(id: string): Edition | undefined {
  return releasedEditions.find((edition) => edition.id === id);
}

/** Whether an edition is publicly released. */
export function isEditionReleased(id: EditionId): boolean {
  return releasedEditions.some((edition) => edition.id === id);
}

/**
 * Merchandise across released editions only. Hidden editions' products
 * can never appear in the store, search, or product routes.
 */
export function releasedMerchandise() {
  return releasedEditions.flatMap((edition) => edition.merchandise);
}

/** Collector Editions across released editions only. */
export function releasedCollectorEditions(): CollectorEdition[] {
  return releasedEditions.flatMap((edition) => edition.collectorEditions);
}

/** Museum Prints across released editions only. */
export function releasedMuseumPrints(): MuseumPrint[] {
  return releasedEditions.flatMap((edition) => edition.museumPrints);
}

/** Look up a Collector Edition by id. Hidden editions resolve to nothing. */
export function getCollectorEdition(id: string): CollectorEdition | undefined {
  return releasedCollectorEditions().find((piece) => piece.id === id);
}

/** Look up a Museum Print by id. Hidden editions resolve to nothing. */
export function getMuseumPrint(id: string): MuseumPrint | undefined {
  return releasedMuseumPrints().find((print) => print.id === id);
}

/**
 * Resolve the gallery Artwork a Collector Edition / Museum Print points at,
 * searching released editions only.
 */
export function getEditionArtwork(artworkId: string): Artwork | undefined {
  for (const edition of releasedEditions) {
    const artwork = edition.gallery.find((piece) => piece.id === artworkId);
    if (artwork) return artwork;
  }
  return undefined;
}
