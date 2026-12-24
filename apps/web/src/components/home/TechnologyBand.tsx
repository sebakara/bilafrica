import {
  Brain,
  Cloud,
  Database,
  Fingerprint,
  Landmark,
  Link2,
  Radio,
  Shield,
  Wallet,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSite } from "@/components/site/SiteContent";

const icons = {
  "Artificial Intelligence": Brain,
  "Blockchain & Digital Assets": Link2,
  "Digital Identity": Fingerprint,
  "Digital Public Infrastructure": Landmark,
  Fintech: Wallet,
  Data: Database,
  Cloud: Cloud,
  Cybersecurity: Shield,
  IoT: Radio,
} as const;

const groups = [
  {
    title: "Intelligent systems",
    items: ["Artificial Intelligence", "Data"],
  },
  {
    title: "Trust and public infrastructure",
    items: ["Blockchain & Digital Assets", "Digital Identity", "Digital Public Infrastructure", "Cybersecurity"],
  },
  {
    title: "Financial and connected systems",
    items: ["Fintech", "Cloud", "IoT"],
  },
] as const;

export function TechnologyBand() {
  const { home, chrome } = useSite();
  const band = chrome.bands.technology;
  const areas = new Map(home.technologyAreas.map((area) => [area.title, area]));

  return (
    <Section tone="white">
      <SectionHeader eyebrow={band.eyebrow} title={band.title} description={band.description} />
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-lg font-semibold text-navy">{group.title}</h3>
            <ul className="mt-5 space-y-4">
              {group.items.map((title) => {
                const area = areas.get(title);
                if (!area) return null;
                const Icon = icons[title] ?? Database;

                return (
                  <li key={title} className="flex items-start gap-3 border-t border-line pt-4">
                    <Icon className="mt-0.5 size-5 text-lagoon" aria-hidden="true" />
                    <p className="font-semibold text-ink">{area.title}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 max-w-2xl">
        <h3 className="text-2xl font-semibold tracking-tight">{band.footer}</h3>
        <p className="mt-3 text-base leading-relaxed text-muted">{band.blockchain}</p>
      </div>
    </Section>
  );
}
