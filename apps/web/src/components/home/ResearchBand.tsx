import Link from "@/components/ui/AppLink";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PublicationCover } from "@/components/graphics/PublicationCover";
import { useInsightList } from "@/components/insights/useInsights";
import { useSite } from "@/components/site/SiteContent";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

const kindTone = {
  "research-report": "text-brand",
  "policy-brief": "text-teal",
  "technology-note": "text-navy",
} as const;

export function ResearchBand() {
  const { home, chrome } = useSite();
  const band = chrome.bands.research;
  const { items } = useInsightList();
  const researchItems = (items ?? [])
    .filter((item) => item.kind === "research-report" || item.kind === "policy-brief" || item.kind === "technology-note")
    .slice(0, 3);

  return (
    <Section tone="tealsoft">
      <SectionHeader eyebrow={band.eyebrow} title={band.title} description={band.description} />
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-navy">
        {home.researchFormats.map((format) => (
          <li key={format}>{format}</li>
        ))}
      </ul>
      {researchItems.length > 0 ? (
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {researchItems.map((insight) => (
            <li key={insight.id} className="grid gap-4 rounded-lg bg-white p-4 sm:grid-cols-[7.5rem_1fr]">
              <PublicationCover insight={insight} className="max-w-[9rem]" />
              <div>
                <p className="text-sm text-muted">
                  <span className={kindTone[insight.kind as keyof typeof kindTone] ?? "text-navy"}>
                    {chrome.insights.kindLabels[insight.kind]}
                  </span>
                  {" · "}
                  {formatDate(insight.publicationDate)}
                  {insight.sample ? ` · ${chrome.insights.sampleBadge}` : ""}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  <Link href={`/insights/${insight.slug}`} className="hover:text-brand">
                    {insight.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{insight.summary}</p>
                <Link href={`/insights/${insight.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  {insight.sample ? chrome.insights.readSample : chrome.insights.read}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
        {band.footerLead}{" "}
        <Link href="/insights" className="font-semibold text-brand">
          {band.footerLink}
        </Link>
        .
      </p>
    </Section>
  );
}
