import { cn } from "@/lib/utils";

export function OrbitalField({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[460px]", className)} aria-hidden="true">
      <svg viewBox="-28 0 500 420" className="h-full w-full">
        <circle cx="210" cy="210" r="168" fill="#0B2347" />
        <circle cx="210" cy="210" r="156" fill="none" stroke="#22D3EE" strokeOpacity="0.35" />
        <circle cx="210" cy="210" r="118" fill="none" stroke="#155EEF" strokeOpacity="0.55" />
        <circle cx="210" cy="210" r="78" fill="none" stroke="#0EA5A8" strokeOpacity="0.7" />
        <path className="orbit-path" d="M78 168 C120 92, 300 92, 342 168" fill="none" stroke="#22D3EE" strokeWidth="1.6" />
        <path className="orbit-path" d="M78 252 C120 328, 300 328, 342 252" fill="none" stroke="#0EA5A8" strokeWidth="1.6" />
        <path d="M210 54 A156 156 0 0 1 366 210" fill="none" stroke="#22D3EE" strokeWidth="2.2" />
        <path d="M366 210 A156 156 0 0 1 210 366" fill="none" stroke="#0EA5A8" strokeWidth="2.2" />
        <path d="M210 366 A156 156 0 0 1 54 210" fill="none" stroke="#155EEF" strokeWidth="2.2" />
        <path d="M54 210 A156 156 0 0 1 210 54" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.2" />
        <path d="M118 118 L210 210 L302 118" fill="none" stroke="#22D3EE" strokeOpacity="0.7" />
        <path d="M118 302 L210 210 L302 302" fill="none" stroke="#0EA5A8" strokeOpacity="0.7" />
        <rect x="168" y="168" width="32" height="32" rx="3" fill="#155EEF" />
        <rect x="204" y="188" width="32" height="32" rx="3" fill="#0EA5A8" />
        <rect x="186" y="208" width="32" height="32" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
        <circle cx="210" cy="54" r="6" fill="#22D3EE" />
        <circle cx="366" cy="210" r="6" fill="#0EA5A8" />
        <circle cx="210" cy="366" r="6" fill="#FFFFFF" />
        <circle cx="54" cy="210" r="6" fill="#155EEF" />
        <circle cx="118" cy="118" r="3.5" fill="#22D3EE" />
        <circle cx="302" cy="118" r="3.5" fill="#0EA5A8" />
        <circle cx="302" cy="302" r="3.5" fill="#155EEF" />
        <circle cx="118" cy="302" r="3.5" fill="#FFFFFF" />
        <text x="210" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          Build
        </text>
        <text x="384" y="214" textAnchor="start" fill="#FFFFFF" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          Research
        </text>
        <text x="210" y="404" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          Advise
        </text>
        <text x="42" y="214" textAnchor="end" fill="#FFFFFF" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          Innovate
        </text>
      </svg>
    </div>
  );
}
