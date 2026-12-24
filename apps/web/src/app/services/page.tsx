import Link from "@/components/ui/AppLink";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { useSite } from "@/components/site/SiteContent";

export default function ServicesPage() {
  const { pages, home } = useSite();
  const page = pages.services;

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        breadcrumbs={[...page.breadcrumbs]}
      />
      <Section>
        <div className="space-y-16">
          {page.pillars.map((pillar, index) => (
            <section key={pillar.label} className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-brand">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">{pillar.label}</h2>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{pillar.text}</p>
              </div>
              <ul className="lg:col-span-7">
                {pillar.links.map((link) => (
                  <li key={link.href} className="border-t border-line first:border-t-0">
                    <Link href={link.href} className="group flex items-center justify-between gap-4 py-4 text-base font-medium hover:text-brand">
                      {link.label}
                      <ArrowRight className="size-4 text-brand" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
      <Section tone="canvas">
        <p className="text-sm font-medium text-brand">{page.engagementsEyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">{page.engagementsTitle}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{page.engagements}</p>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2">
          {home.engagementModels.map((item) => (
            <li key={item.title} className="border-t border-line pt-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted">{page.ventures}</p>
      </Section>
      <CTASection
        primaryLabel={page.cta.primaryLabel}
        secondaryHref={page.cta.secondaryHref}
        secondaryLabel={page.cta.secondaryLabel}
      />
    </>
  );
}
