import { describe, it, expect } from "vitest";
import {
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
} from "@/content/editions";
import { storeProducts } from "@/content/store";
import { acts } from "@/content/journey";
import { founderProducts } from "@/content/collection";
import { galleryArtworks } from "@/content/gallery";
import {
  editionTwoActs,
  editionTwoCertificate,
  editionTwoCollectorContent,
  editionTwoCollectorEditions,
  editionTwoFounderCollection,
  editionTwoGallery,
  editionTwoMuseumPrints,
} from "@/content/edition-two";

describe("Edition Foundation", () => {
  it("only Edition I is publicly released", () => {
    expect(releasedEditions).toHaveLength(1);
    expect(releasedEditions[0]?.id).toBe("edition-i");
    expect(releasedEditions[0]?.status).toBe("live");
  });

  it("Edition II is completely hidden", () => {
    expect(getReleasedEdition("edition-ii")).toBeUndefined();
    expect(isEditionReleased("edition-ii")).toBe(false);
  });

  it("Edition III is completely hidden", () => {
    expect(getReleasedEdition("edition-iii")).toBeUndefined();
    expect(isEditionReleased("edition-iii")).toBe(false);
  });

  it("Edition I reuses the existing journey without duplication", () => {
    expect(liveEdition.journey).toBe(acts);
    expect(liveEdition.gallery).toBe(galleryArtworks);
    expect(liveEdition.merchandise).toBe(founderProducts);
  });

  it("hidden merchandise is inaccessible from released surfaces", () => {
    const products = releasedMerchandise();
    expect(products).toEqual(founderProducts);
  });

  it("unknown edition ids resolve to nothing", () => {
    expect(getReleasedEdition("edition-iv")).toBeUndefined();
    expect(getReleasedEdition("")).toBeUndefined();
  });
});

describe("Collection Architecture", () => {
  it("collector editions reference existing gallery artwork only (no duplication)", () => {
    const artworkIds = new Set(galleryArtworks.map((a) => a.id));
    for (const piece of releasedCollectorEditions()) {
      expect(artworkIds.has(piece.artworkId)).toBe(true);
    }
  });

  it("museum prints reference existing gallery artwork only (no duplication)", () => {
    const artworkIds = new Set(galleryArtworks.map((a) => a.id));
    for (const print of releasedMuseumPrints()) {
      expect(artworkIds.has(print.artworkId)).toBe(true);
    }
  });

  it("purchasable structures link existing store products only — no new inventory", () => {
    const productIds = new Set(storeProducts.map((p) => p.id));
    const linked = [
      ...releasedCollectorEditions(),
      ...releasedMuseumPrints(),
    ].filter((item) => item.productId != null);
    for (const item of linked) {
      expect(productIds.has(item.productId as string)).toBe(true);
    }
  });

  it("every released collector edition includes a numbered certificate", () => {
    for (const piece of releasedCollectorEditions()) {
      expect(piece.certificate.included).toBe(true);
      expect(piece.certificate.individuallyNumbered).toBe(true);
    }
  });

  it("collector information exists for the live edition", () => {
    expect(liveEdition.collector.information?.length).toBeGreaterThan(0);
  });

  it("hidden editions expose no collector editions or museum prints", () => {
    const releasedArtworkIds = new Set(galleryArtworks.map((a) => a.id));
    expect(
      releasedCollectorEditions().every((p) => releasedArtworkIds.has(p.artworkId)),
    ).toBe(true);
    expect(
      releasedMuseumPrints().every((p) => releasedArtworkIds.has(p.artworkId)),
    ).toBe(true);
    expect(getCollectorEdition("ce-anything-edition-ii")).toBeUndefined();
    expect(getMuseumPrint("mp-anything-edition-iii")).toBeUndefined();
  });

  it("artwork lookup resolves released artwork and nothing else", () => {
    expect(getEditionArtwork("all-women")?.title).toBe("All Women");
    expect(getEditionArtwork("the-legend-black-rose")?.title).toBe(
      "The Legend Black Rose",
    );
    expect(getEditionArtwork("hidden-artwork")).toBeUndefined();
  });
});

describe("Edition II Foundation", () => {
  it("has the complete journey structure — all acts and reserved chapters", () => {
    expect(editionTwoActs).toHaveLength(4);
    expect(editionTwoActs.map((a) => a.label)).toEqual([
      "Act I",
      "Act II",
      "Act III",
      "Finale",
    ]);
    for (const act of editionTwoActs) {
      expect(act.poems.length).toBeGreaterThan(0);
    }
  });

  it("every structure slot is empty — no artwork, poems, or content installed", () => {
    for (const act of editionTwoActs) {
      expect(act.title).toBe("");
      expect(act.description).toBe("");
      expect(act.cover).toBeNull();
      for (const chapter of act.poems) {
        expect(chapter.title).toBe("");
        expect(chapter.stanzas).toHaveLength(0);
        expect(chapter.artwork).toBeNull();
        expect(chapter.heroArtwork).toBeNull();
      }
    }
    expect(editionTwoGallery).toHaveLength(0);
    expect(editionTwoCollectorEditions).toHaveLength(0);
    expect(editionTwoMuseumPrints).toHaveLength(0);
    expect(editionTwoFounderCollection).toHaveLength(0);
  });

  it("collector information and certificate structures are in place but empty", () => {
    expect(editionTwoCollectorContent.headline).toBe("");
    expect(editionTwoCollectorContent.notes).toHaveLength(0);
    expect(editionTwoCollectorContent.information?.length).toBeGreaterThan(0);
    for (const section of editionTwoCollectorContent.information ?? []) {
      expect(section.title).toBe("");
      expect(section.body).toBe("");
    }
    expect(editionTwoCertificate.included).toBe(true);
    expect(editionTwoCertificate.individuallyNumbered).toBe(true);
    expect(editionTwoCertificate.description).toBe("");
  });

  it("Edition II remains completely hidden from every public surface", () => {
    expect(getReleasedEdition("edition-ii")).toBeUndefined();
    expect(isEditionReleased("edition-ii")).toBe(false);
    expect(releasedEditions.some((e) => e.id === "edition-ii")).toBe(false);
    expect(
      releasedMerchandise().some((p) =>
        editionTwoFounderCollection.includes(p),
      ),
    ).toBe(false);
    expect(getCollectorEdition("ce-ii-anything")).toBeUndefined();
    expect(getMuseumPrint("mp-ii-anything")).toBeUndefined();
  });

  it("Edition II chapter ids never collide with the live journey", () => {
    const liveIds = new Set(
      acts.flatMap((act) => act.poems.map((p) => p.id)),
    );
    for (const act of editionTwoActs) {
      for (const chapter of act.poems) {
        expect(liveIds.has(chapter.id)).toBe(false);
      }
    }
  });

  it("Edition I remains unchanged", () => {
    expect(liveEdition.journey).toBe(acts);
    expect(liveEdition.gallery).toBe(galleryArtworks);
    expect(liveEdition.merchandise).toBe(founderProducts);
    expect(liveEdition.status).toBe("live");
  });
});
