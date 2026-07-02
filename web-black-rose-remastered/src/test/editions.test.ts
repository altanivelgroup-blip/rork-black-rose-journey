import { describe, it, expect } from "vitest";
import {
  releasedEditions,
  liveEdition,
  getReleasedEdition,
  isEditionReleased,
  releasedMerchandise,
} from "@/content/editions";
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
