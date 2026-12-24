import Link from "@/components/ui/AppLink";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Radio,
  Shield,
  Sprout,
  Wallet,
  Globe,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSite } from "@/components/site/SiteContent";

const homepageIndustries = [
  "financial-services",
  "government",
  "fintech",
  "healthcare",
  "telecommunications",
  "insurance",
  "education",
  "startups",
  "development",
];

const icons = {
  "financial-services": Landmark,
  government: Building2,
  fintech: Wallet,
  healthcare: HeartPulse,
  telecommunications: Radio,
  insurance: Shield,
  education: GraduationCap,
  startups: Sprout,
  development: Globe,
} as const;

export function IndustriesBand() {
  const { industries, chrome } = useSite();
  const band = chrome.bands.industries;
  const visible = homepageIndustries
    .map((slug) => industries.find((industry) => industry.slug === slug))
    .filter((industry) => industry !== undefined);

  return (
    <Section tone="soft">
      <SectionHeader eyebrow={band.eyebrow} title={band.title} description={band.description} />
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((industry) => {
          const Icon = icons[industry.slug as keyof typeof icons] ?? Landmark;

          return (
            <li key={industry.slug}>
              <Link
                href={`/industries#${industry.slug}`}
                className="group block h-full rounded-lg border border-white bg-white/85 p-5 transition-colors hover:border-brand/25 hover:bg-white"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-navy text-aqua">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="mt-4 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold group-hover:text-brand">{industry.name}</h3>
                  <ArrowRight className="size-4 text-muted transition-colors group-hover:text-brand" aria-hidden="true" />
                </span>
                <p className="mt-2 text-sm leading-relaxed text-muted">{industry.summary}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
