import { BookOpen, Boxes, Compass, Waypoints } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSite } from "@/components/site/SiteContent";
import { practiceIdentity, type PracticeName } from "@/lib/practices";

const icons = {
  Build: Boxes,
  Research: BookOpen,
  Advise: Compass,
  Innovate: Waypoints,
} as const;

export function Principles() {
  const { home, chrome } = useSite();
  const band = chrome.bands.principles;

  return (
    <Section tone="white">
      <SectionHeader eyebrow={band.eyebrow} title={band.title} description={band.description} />
      <ol className="mt-10 grid gap-5 md:grid-cols-2">
        {home.principles.map((principle, index) => {
          const identity = practiceIdentity[principle.title as PracticeName] ?? practiceIdentity.Build;
          const Icon = icons[principle.title as keyof typeof icons] ?? Boxes;

          return (
            <li key={principle.title} className={`rounded-lg p-6 sm:p-7 ${identity.surface}`}>
              <div className="flex items-center justify-between gap-4">
                <Icon className={`size-6 ${identity.icon}`} aria-hidden="true" />
                <p className={`text-sm font-semibold ${identity.invert ? "text-aqua" : identity.accent}`}>
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>
              <span className={`mt-5 block h-0.5 w-10 ${identity.rule}`} aria-hidden="true" />
              <h3 className={`mt-4 text-2xl font-semibold tracking-tight ${identity.invert ? "text-white" : "text-ink"}`}>
                {principle.title}
              </h3>
              <p className={`mt-3 max-w-md text-base leading-relaxed ${identity.invert ? "text-foam" : "text-muted"}`}>
                {principle.statement}
              </p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
