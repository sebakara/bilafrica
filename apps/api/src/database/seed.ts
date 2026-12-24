import { insights as seedInsights, siteDocument, siteDocumentNeedsUpgrade, upgradeSiteDocument } from "@bil/shared";
import type { Knex } from "knex";

export async function seedInsightsIfEmpty(database: Knex) {
  const row = await database("insights").count<{ total: number }>({ total: "*" }).first();
  if (Number(row?.total ?? 0) > 0) return;

  await database("insights").insert(
    seedInsights.map((insight) => ({
      id: insight.id,
      slug: insight.slug,
      title: insight.title,
      subtitle: insight.subtitle ?? null,
      summary: insight.summary,
      kind: insight.kind,
      category: insight.category,
      topics: JSON.stringify(insight.topics),
      publication_date: insight.publicationDate,
      reading_time: insight.readingTime,
      featured: insight.featured ? 1 : 0,
      sample: insight.sample ? 1 : 0,
      authors: JSON.stringify(insight.authors),
      content: JSON.stringify(insight.content),
    })),
  );
}

export async function seedSiteContent(database: Knex) {
  const existing = await database("site_documents").where({ key: "public" }).first();
  if (!existing) {
    await database("site_documents").insert({ key: "public", body: JSON.stringify(siteDocument) });
    return;
  }

  const current = typeof existing.body === "string" ? JSON.parse(existing.body) : existing.body;
  if (!siteDocumentNeedsUpgrade(current)) return;

  await database("site_documents")
    .where({ key: "public" })
    .update({ body: JSON.stringify(upgradeSiteDocument(current)), updated_at: database.fn.now() });
}
