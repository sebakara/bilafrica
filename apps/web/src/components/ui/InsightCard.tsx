import Link from "@/components/ui/AppLink";
import { ArrowRight } from "lucide-react";
import { PublicationCover } from "@/components/graphics/PublicationCover";
import { useSite } from "@/components/site/SiteContent";
import type { Insight } from "@/types/content";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function InsightCard({ insight }: { insight: Insight }) {
  const { chrome } = useSite();
  const labels = chrome.insights;

  return (
    <article className="grid grid-cols-[7.5rem_1fr] gap-5 border-t border-line py-6 sm:grid-cols-[10rem_1fr] sm:gap-6 lg:grid-cols-[12rem_1fr]">
      <PublicationCover insight={insight} />
      <div>
        <p className="text-sm text-muted">
          {labels.kindLabels[insight.kind]}
          {" · "}
          {insight.category}
          {" · "}
          {formatDate(insight.publicationDate)}
          {insight.sample ? ` · ${labels.sampleBadge}` : ""}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">
          <Link href={`/insights/${insight.slug}`} className="hover:text-brand">
            {insight.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted">{insight.summary}</p>
        <Link href={`/insights/${insight.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
          {insight.sample ? labels.readSample : labels.read}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ArticleCard({ insight }: { insight: Insight }) {
  return <InsightCard insight={insight} />;
}

export function ResearchCard({ insight }: { insight: Insight }) {
  return <InsightCard insight={insight} />;
}
