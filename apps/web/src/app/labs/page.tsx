import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { DetailBand } from "@/components/services/DetailBand";
import { LabsLifecycle } from "@/components/graphics/LabsLifecycle";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { useSite } from "@/components/site/SiteContent";

export default function LabsPage() {
  const { pages, capabilities } = useSite();
  const page = pages.labs;

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        breadcrumbs={[...page.breadcrumbs]}
        actions={
          <Button href="/contact" size="lg">
            {page.action}
          </Button>
        }
      />
      <Section>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section tone="dark">
        <h2 className="text-3xl font-semibold tracking-tight">{page.lifecycleTitle}</h2>
        <div className="mt-10">
          <LabsLifecycle steps={capabilities.labLifecycle} />
        </div>
      </Section>
      <DetailBand
        id="domains"
        groups={[
          { title: page.domainsTitle, items: [...capabilities.labDomains] },
          { title: page.servicesTitle, items: capabilities.labServices.map((title) => ({ title })) },
        ]}
      />
      <CTASection title={page.cta.title} description={page.cta.description} primaryLabel={page.cta.primaryLabel} />
    </>
  );
}
