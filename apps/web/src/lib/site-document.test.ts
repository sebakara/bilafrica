import { siteDocument, siteDocumentError, siteDocumentNeedsUpgrade, upgradeSiteDocument } from "@bil/shared";
import { describe, expect, it } from "vitest";

describe("site content validation", () => {
  it("accepts the public site document", () => {
    expect(siteDocumentError(siteDocument)).toBeNull();
  });

  it("rejects a document that drops a section", () => {
    const { pages, ...rest } = siteDocument;
    expect(pages).toBeTruthy();
    expect(siteDocumentError(rest)).toBe("Missing pages.");
  });

  it("fills missing redesign fields from the defaults", () => {
    const legacy = {
      ...siteDocument,
      chrome: {
        ...siteDocument.chrome,
        hero: {
          line: "Technology that moves ideas into reality.",
          primaryLabel: "Explore What We Do",
          primaryHref: "/services",
          secondaryLabel: "Talk to BIL",
          secondaryHref: "/contact",
        },
      },
      pages: {
        ...siteDocument.pages,
        products: undefined,
      },
    };

    expect(siteDocumentNeedsUpgrade(legacy)).toBe(true);
    const upgraded = upgradeSiteDocument(legacy);
    expect(upgraded.pages.products.name).toBe("Skilfabric");
    expect(upgraded.chrome.hero.description).toContain("emerging-technology company");
    expect(upgraded.home.capabilities).toHaveLength(5);
  });
});
