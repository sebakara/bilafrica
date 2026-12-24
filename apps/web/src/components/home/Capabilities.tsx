import Link from "@/components/ui/AppLink";
import { ArrowRight, BookOpen, Compass, FlaskConical, Layers, Network } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { useSite } from "@/components/site/SiteContent";

const icons = {
  technology: Layers,
  labs: FlaskConical,
  advisory: Compass,
  research: BookOpen,
  ecosystem: Network,
} as const;

const iconTone = {
  technology: "bg-brand text-white",
  labs: "bg-navy text-aqua",
  advisory: "bg-navy text-white",
  research: "bg-lagoon text-white",
  ecosystem: "bg-teal text-white",
} as const;

export function Capabilities() {
  const { home, chrome } = useSite();
  const band = chrome.bands.capabilities;

  return (
    <Section tone="soft">
      <div className="max-w-3xl">
        <h2 className="text-lg font-bold text-brand sm:text-xl">{band.eyebrow}</h2>
        <p className="mt-3 text-4xl font-medium tracking-tight text-balance sm:text-5xl">{band.title}</p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{band.description}</p>
      </div>
      <ul className="mt-10 grid gap-4">
        {home.capabilities.map((capability) => {
          const Icon = icons[capability.icon as keyof typeof icons] ?? Layers;
          const tone = iconTone[capability.icon as keyof typeof iconTone] ?? iconTone.technology;

          return (
            <li key={capability.href}>
              <Link
                href={capability.href}
                className="group grid gap-4 rounded-lg border border-white bg-white/80 p-5 transition-colors hover:border-brand/30 hover:bg-white sm:grid-cols-[3rem_12rem_1fr_auto] sm:items-center"
              >
                <span className={`flex size-11 items-center justify-center rounded-md ${tone}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold tracking-tight group-hover:text-brand">{capability.title}</h3>
                <p className="max-w-2xl text-base leading-relaxed text-muted">{capability.description}</p>
                <ArrowRight
                  className="hidden size-4 text-brand transition-transform duration-200 group-hover:translate-x-0.5 sm:block"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
