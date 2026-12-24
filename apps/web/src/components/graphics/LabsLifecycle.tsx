import { cn } from "@/lib/utils";

type Step = { title: string; description: string };

export function LabsLifecycle({ steps, className }: { steps: readonly Step[]; className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <svg viewBox="0 0 1000 92" className="mb-8 hidden w-full lg:block" role="img" aria-label="Explore, Research, Prototype, Validate, Deploy">
        <path className="orbit-path" d="M40 28 H960" fill="none" stroke="#155EEF" strokeWidth="2.5" />
        <path d="M40 28 H960" fill="none" stroke="#0EA5A8" strokeOpacity="0.45" strokeWidth="6" />
        {steps.map((step, index) => {
          const x = 40 + index * 230;
          return (
            <g key={step.title}>
              <circle cx={x} cy="28" r="16" fill="#07152B" stroke="#22D3EE" strokeWidth="2" />
              <circle cx={x} cy="28" r="6" fill={index % 2 === 0 ? "#155EEF" : "#0EA5A8"} />
              <text x={x} y="72" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontFamily="Manrope, sans-serif" fontWeight="600">
                {step.title}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.title} className="relative border-t border-white/15 pt-5 lg:border-t-0 lg:pt-0">
            <span className="text-sm font-semibold text-aqua">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-semibold lg:sr-only">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-foam">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
