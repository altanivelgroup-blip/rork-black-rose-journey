/** Single import surface for all editable content. */
export * from "./types";
export { acts, journeyFlow, findEntry, getAct } from "./journey";
export type { JourneyEntry } from "./journey";
export { galleryArtworks } from "./gallery";
export { founderProducts, getProduct } from "./collection";
export { storeCategories, storeProducts, productsByCategory } from "./store";
export { aboutSections } from "./about";
export {
  releasedEditions,
  liveEdition,
  getReleasedEdition,
  isEditionReleased,
  releasedMerchandise,
  releasedCollectorEditions,
  releasedMuseumPrints,
  getCollectorEdition,
  getMuseumPrint,
  getEditionArtwork,
} from "./editions";

/** Hero artwork — the Black Rose cover, the visual identity of the experience. */
export const HERO_COVER = "/assets/black-rose-cover.png";
