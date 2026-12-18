import { describe, expect, it } from "vitest";

import { contactUrl, filterPortfolio, portfolioItems, siteConfig } from "./site";

describe("Império Digital commercial content", () => {
  it("directs quote actions to the WhatsApp number supplied by the user", () => {
    expect(contactUrl).toContain("https://wa.me/5531998786967");
    expect(siteConfig.whatsappDisplay).toBe("(31) 99878-6967");
  });

  it("distinguishes the three supplied artworks from the remaining layout placeholders", () => {
    const suppliedImages = portfolioItems.flatMap((item) => (item.placeholder ? [] : [item.image]));

    expect(suppliedImages).toHaveLength(3);
    expect(
      suppliedImages.every(
        (image) =>
          image.src.length > 0 && image.alt.length > 0 && image.width > 0 && image.height > 0,
      ),
    ).toBe(true);
    expect(portfolioItems.filter((item) => item.placeholder)).toHaveLength(3);
  });

  it("filters the portfolio by the requested category", () => {
    const videos = filterPortfolio("Vídeos");
    expect(videos.length).toBeGreaterThan(0);
    expect(videos.every((item) => item.category === "Vídeos")).toBe(true);
    expect(filterPortfolio("Todos")).toEqual(portfolioItems);
  });
});
