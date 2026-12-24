import { cn } from "@/lib/utils";

const steps = ["Learning", "Assessment", "Verification", "Portfolio", "Opportunity"];

export function ProductVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn("rounded-lg border border-line bg-white p-5", className)}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <p className="text-sm font-semibold text-navy">Skilfabric</p>
        <span className="h-1.5 w-10 rounded-full bg-lagoon/70" />
      </div>
      <ol className="mt-4 space-y-2.5">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3">
            <span className="flex size-6 items-center justify-center rounded-sm bg-ice text-[0.7rem] font-semibold text-brand">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-line" />
            <span className="text-sm text-muted">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
