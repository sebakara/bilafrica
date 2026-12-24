import { Section } from "@/components/ui/Section";
import { AfricaNetwork } from "@/components/graphics/AfricaNetwork";
import { useSite } from "@/components/site/SiteContent";

export function AfricaBand() {
  const { chrome } = useSite();
  const band = chrome.bands.africa;

  return (
    <Section tone="brand">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="max-w-2xl lg:col-span-8">
          <p className="text-sm font-medium text-white">{band.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">{band.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white">{band.description}</p>
        </div>
        <div className="lg:col-span-4">
          <AfricaNetwork tone="dark" />
        </div>
      </div>
    </Section>
  );
}
