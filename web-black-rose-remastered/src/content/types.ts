/**
 * Content model for the Black Rose Remastered Visual Edition.
 *
 * Everything the experience displays is described by these types so that
 * poems, artwork, narration and motion assets can be added or edited later
 * without touching page layout. Treat these files as the editable "CMS".
 */

/** A single poem / page inside an act of The Journey. */
export type Poem = {
  /** URL-safe id, unique across the whole journey. */
  id: string;
  title: string;
  /** Optional roman/era subtitle shown under the title. */
  subtitle?: string;
  /** Stanzas. Each string is one stanza; line breaks via "\n". Empty = placeholder. */
  stanzas: string[];
  /** Static artwork for this page. Null = framed placeholder. */
  artwork?: string | null;
  /** Permanent full-width chapter artwork placed before the poem text. */
  heroArtwork?: string | null;
  /** Future narration audio url. Null = control shown but disabled. */
  narrationUrl?: string | null;
  /** Future motion-artwork (video/animation) url. Null = placeholder. */
  motionUrl?: string | null;
};

/** One act of the digital book. */
export type Act = {
  id: string;
  /** e.g. "Act I" */
  label: string;
  title: string;
  /** Short atmospheric description shown on the act cover. */
  description: string;
  /** Cover image for the act. */
  cover?: string | null;
  poems: Poem[];
};

/** A gallery artwork piece. */
export type Artwork = {
  id: string;
  title: string;
  caption: string;
  image: string;
  /** Reserved for future print sales. */
  printAvailable: boolean;
};

/** A founder's collection product. */
export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  image?: string | null;
  category: StoreCategoryId;
};

export type StoreCategoryId = "books" | "digital" | "prints" | "apparel";

export type StoreCategory = {
  id: StoreCategoryId;
  name: string;
  description: string;
};

export type AboutSection = {
  id: string;
  label: string;
  title: string;
  body: string[];
};

/* ------------------------------------------------------------------ */
/* Edition Foundation                                                  */
/* ------------------------------------------------------------------ */

/** Stable edition identifiers. Never change once assigned. */
export type EditionId = "edition-i" | "edition-ii" | "edition-iii";

/**
 * Release state of an edition.
 * - "live": publicly visible everywhere.
 * - "hidden": must never appear in navigation, search, store, or any page.
 */
export type EditionStatus = "live" | "hidden";

/** Certificate of authenticity details for an edition's collector pieces. */
export type EditionCertificate = {
  included: boolean;
  individuallyNumbered: boolean;
  description: string;
};

/** Collector-facing messaging for an edition. */
export type CollectorContent = {
  headline: string;
  notes: string[];
};

/**
 * One complete Limited Edition. Each edition owns its full content set:
 * journey (acts → chapters → poems + artwork), gallery, merchandise,
 * collector content and certificate information.
 *
 * Releasing a future edition = fill in its content and flip `status`
 * to "live". No page, route, or component rebuild required.
 */
export type Edition = {
  id: EditionId;
  /** 1, 2, 3 … */
  number: number;
  /** e.g. "Edition I" */
  label: string;
  /** e.g. "Remastered Visual Edition" */
  title: string;
  status: EditionStatus;
  /** The edition's journey: acts containing chapters/poems with artwork. */
  journey: Act[];
  /** The edition's gallery artwork. */
  gallery: Artwork[];
  /** The edition's merchandise. Hidden editions' products are inaccessible. */
  merchandise: Product[];
  collector: CollectorContent;
  certificate: EditionCertificate;
};
