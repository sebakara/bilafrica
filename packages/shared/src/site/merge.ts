import { siteDocument, type SiteDocument } from "./document";

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function fillMissingSiteContent(value: unknown, defaults: unknown = siteDocument): unknown {
  if (value === undefined || value === null) return defaults;

  if (Array.isArray(defaults)) {
    return Array.isArray(value) ? value : defaults;
  }

  if (isRecord(defaults)) {
    const source = isRecord(value) ? value : {};
    const next: Record<string, unknown> = { ...source };

    for (const [key, fallback] of Object.entries(defaults)) {
      next[key] = fillMissingSiteContent(source[key], fallback);
    }

    return next;
  }

  return value;
}

function needsRedesignUpgrade(value: unknown) {
  if (!isRecord(value) || !isRecord(value.pages) || !isRecord(value.chrome) || !isRecord(value.chrome.hero)) {
    return true;
  }

  return !isRecord(value.pages.products) || typeof value.chrome.hero.description !== "string";
}

export function upgradeSiteDocument(value: unknown): SiteDocument {
  const filled = fillMissingSiteContent(value) as SiteDocument;

  if (!needsRedesignUpgrade(value)) {
    return filled;
  }

  return {
    ...filled,
    chrome: {
      ...filled.chrome,
      header: { ...filled.chrome.header, ...siteDocument.chrome.header },
      hero: siteDocument.chrome.hero,
      cta: siteDocument.chrome.cta,
      bands: { ...filled.chrome.bands, ...siteDocument.chrome.bands },
      forms: { ...filled.chrome.forms, fullName: siteDocument.chrome.forms.fullName },
    },
    home: {
      ...filled.home,
      principles: siteDocument.home.principles,
      capabilities: siteDocument.home.capabilities,
      technologyAreas: siteDocument.home.technologyAreas,
      labSteps: siteDocument.home.labSteps,
      researchFormats: siteDocument.home.researchFormats,
    },
    navigation: {
      ...filled.navigation,
      footerNavigation: siteDocument.navigation.footerNavigation,
    },
    catalog: {
      ...filled.catalog,
      interestAreas: siteDocument.catalog.interestAreas,
    },
    capabilities: {
      ...filled.capabilities,
      labLifecycle: siteDocument.capabilities.labLifecycle,
    },
    pages: {
      ...filled.pages,
      products: siteDocument.pages.products,
      services: {
        ...filled.pages.services,
        pillars: siteDocument.pages.services.pillars,
      },
      about: {
        ...filled.pages.about,
        approach: {
          ...filled.pages.about.approach,
          title: siteDocument.pages.about.approach.title,
        },
        africa: {
          ...filled.pages.about.africa,
          title: siteDocument.pages.about.africa.title,
        },
      },
    },
  };
}

export function siteDocumentNeedsUpgrade(value: unknown) {
  return needsRedesignUpgrade(value);
}
