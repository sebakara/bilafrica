import { cn } from "@/lib/utils";
import type { Insight } from "@/types/content";

const covers = {
  "research-report": "bg-navy",
  "policy-brief": "bg-teal",
  "technology-note": "bg-brand",
  article: "bg-ink",
  perspective: "bg-navy",
  "case-study": "bg-teal",
} as const;

export function PublicationCover({
  insight,
  className,
}: {
  insight: Pick<Insight, "title" | "kind" | "coverImage" | "sample">;
  className?: string;
}) {
  if (insight.coverImage) {
    return (
      <img
        src={insight.coverImage}
        alt=""
        className={cn("aspect-[4/5] w-full rounded-md object-cover", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex aspect-[4/5] w-full flex-col justify-between rounded-md p-4 text-white",
        covers[insight.kind] ?? "bg-navy",
        className,
      )}
      aria-hidden="true"
    >
      <p className="text-xs font-semibold tracking-wide text-aqua uppercase">{insight.kind.replace("-", " ")}</p>
      <p className="text-lg font-semibold leading-snug">{insight.title}</p>
      {insight.sample ? <p className="text-xs text-foam">Sample format</p> : <p className="text-xs text-foam">BIL</p>}
    </div>
  );
}
