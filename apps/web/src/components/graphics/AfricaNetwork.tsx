import { cn } from "@/lib/utils";

export function AfricaNetwork({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const outline = tone === "dark" ? "#FFFFFF" : "#155EEF";
  const line = tone === "dark" ? "#22D3EE" : "#0EA5A8";
  const node = tone === "dark" ? "#FFFFFF" : "#0B2347";

  return (
    <div className={cn("relative mx-auto aspect-[4/5] w-full max-w-[300px]", className)} aria-hidden="true">
      <svg viewBox="0 0 280 350" className="h-full w-full">
        <path
          d="M148 28 C176 34, 198 58, 206 88 C214 118, 198 142, 188 168 C180 190, 186 214, 176 242 C166 272, 148 304, 132 322 C118 304, 108 276, 104 248 C98 214, 86 196, 78 168 C70 138, 78 108, 96 82 C112 58, 128 34, 148 28 Z"
          fill={tone === "dark" ? "rgba(255,255,255,0.08)" : "none"}
          stroke={outline}
          strokeOpacity={tone === "dark" ? 0.9 : 0.35}
          strokeWidth="1.6"
        />
        <path className="orbit-path" d="M96 82 L148 118 L206 88" fill="none" stroke={line} strokeWidth="1.6" />
        <path d="M78 168 L148 118 L188 168" fill="none" stroke={outline} strokeOpacity="0.7" strokeWidth="1.4" />
        <path d="M104 248 L148 210 L176 242" fill="none" stroke={line} strokeOpacity="0.85" strokeWidth="1.4" />
        <path d="M148 118 L148 210 L132 322" fill="none" stroke={outline} strokeOpacity="0.55" strokeWidth="1.4" />
        <circle cx="148" cy="28" r="4.5" fill={node} />
        <circle cx="206" cy="88" r="4.5" fill={line} />
        <circle cx="96" cy="82" r="4.5" fill={node} />
        <circle cx="148" cy="118" r="5.5" fill={tone === "dark" ? "#22D3EE" : "#0B2347"} />
        <circle cx="78" cy="168" r="4.5" fill={line} />
        <circle cx="188" cy="168" r="4.5" fill={node} />
        <circle cx="148" cy="210" r="5.5" fill={line} />
        <circle cx="104" cy="248" r="4.5" fill={node} />
        <circle cx="176" cy="242" r="4.5" fill={line} />
        <circle cx="132" cy="322" r="4.5" fill={node} />
      </svg>
    </div>
  );
}
