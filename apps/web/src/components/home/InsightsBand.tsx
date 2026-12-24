import Link from "@/components/ui/AppLink";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { PublicationCover } from "@/components/graphics/PublicationCover";
import { useInsightList } from "@/components/insights/useInsights";
import { getFeaturedInsights, sortInsights } from "@/lib/insights";
import { useSite } from "@/components/site/SiteContent";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

const researchKinds = new Set(["research-report", "policy-brief", "technology-note"]);

export function InsightsBand() {
  const { items, error } = useInsightList();
  const { chrome } = useSite();
  const band = chrome.bands.insights;
  const editorial = items ? sortInsights(items).filter((item) => !researchKinds.has(item.kind)).slice(0, 3) : null;
  const visible = editorial && editorial.length > 0 ? editorial : items ? getFeaturedInsights(3, items) : null;
  const onlySamples = !visible || visible.every((item) => item.sample);

  return (
    <Section tone="white">
      <SectionHeader
        eyebrow={band.eyebrow}
        title={band.title}
        description={onlySamples ? band.sampleDescription : band.publishedDescription}
        action={
          <Button href="/insights" variant="outline">
            {band.action}
          </Button>
        }
      />
      {error ? <p className="mt-8 text-sm text-muted">{band.error}</p> : null}
      <ul className="mt-10 grid gap-8 md:grid-cols-3">
        {visible?.map((insight) => (
          <li key={insight.id}>
            <PublicationCover insight={insight} />
            <p className="mt-4 text-sm text-muted">
              <span className="font-medium text-brand">{insight.category}</span>
              {" · "}
              <span className="text-lagoon">{formatDate(insight.publicationDate)}</span>
              {insight.sample ? ` · ${chrome.insights.sampleBadge}` : ""}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              <Link href={`/insights/${insight.slug}`} className="hover:text-brand">
                {insight.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{insight.summary}</p>
            <Link href={`/insights/${insight.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
              {insight.sample ? chrome.insights.readSample : chrome.insights.read}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
