import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { LabsLifecycle } from "@/components/graphics/LabsLifecycle";
import { useSite } from "@/components/site/SiteContent";

export function LabsBand() {
  const { home, chrome } = useSite();
  const band = chrome.bands.labs;

  return (
    <Section tone="dark">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-aqua">{band.eyebrow}</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{band.title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-foam">{band.description}</p>
      </div>
      <div className="mt-10">
        <LabsLifecycle steps={home.labSteps} />
      </div>
      <div className="mt-10">
        <Button href="/labs" variant="dark">
          {band.action}
        </Button>
      </div>
    </Section>
  );
}
