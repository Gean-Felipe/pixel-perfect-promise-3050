import { describe, expect, it } from "vitest";

import { contactUrl, filterPortfolio, portfolioItems, siteConfig } from "./site";

describe("Império Digital commercial content", () => {
  it("directs quote actions to the WhatsApp number supplied by the user", () => {
    expect(contactUrl).toContain("https://wa.me/5531998786967");
    expect(siteConfig.whatsappDisplay).toBe("(31) 99878-6967");
  });

  it("marks every portfolio layout as a placeholder instead of invented client work", () => {
    expect(portfolioItems.length).toBeGreaterThan(0);
    expect(portfolioItems.every((item) => item.placeholder)).toBe(true);
  });

  it("filters the portfolio by the requested category", () => {
    const videos = filterPortfolio("Vídeos");
    expect(videos.length).toBeGreaterThan(0);
    expect(videos.every((item) => item.category === "Vídeos")).toBe(true);
    expect(filterPortfolio("Todos")).toEqual(portfolioItems);
  });
});
