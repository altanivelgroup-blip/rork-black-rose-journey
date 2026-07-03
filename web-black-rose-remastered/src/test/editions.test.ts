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
