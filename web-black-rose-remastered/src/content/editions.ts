import type { Edition, EditionId } from "./types";
import { acts } from "./journey";
import { galleryArtworks } from "./gallery";
import { founderProducts } from "./collection";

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
  merchandise: founderProducts,
  collector: {
    headline: "Founder Collection — Limited Release",
    notes: [
      "Individually Numbered",
      "Certificate of Authenticity Included",
      "Once Sold Out — Never Produced Again",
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
 * Edition II — HIDDEN. Empty scaffold awaiting content.
 * Add its acts/chapters/artwork/poems/merchandise here when ready,
 * then set status to "live" to release.
 */
const editionTwo: Edition = {
  id: "edition-ii",
  number: 2,
  label: "Edition II",
  title: "",
  status: "hidden",
  journey: [],
  gallery: [],
  merchandise: [],
  collector: { headline: "", notes: [] },
  certificate: { included: true, individuallyNumbered: true, description: "" },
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
