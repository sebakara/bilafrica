import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { ProductShot } from "@/components/graphics/ProductShot";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { useSite } from "@/components/site/SiteContent";

export default function ProductsPage() {
  const page = useSite().pages.products;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} breadcrumbs={[...page.breadcrumbs]} />
      <section className="bg-navy py-14 text-white sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-aqua">{page.relation}</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">{page.name}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foam">{page.summary}</p>
            <div className="mt-8">
              <Button href={page.href} size="lg" className="bg-brand text-white hover:bg-cobalt">
                {page.action}
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProductShot />
          </div>
        </Container>
      </section>
      <Section>
        <dl className="grid max-w-3xl gap-8 sm:grid-cols-2">
          <div className="border-t border-line pt-4">
            <dt className="text-sm font-semibold">Challenge</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">{page.challenge}</dd>
          </div>
          <div className="border-t border-line pt-4">
            <dt className="text-sm font-semibold">Approach</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">{page.approach}</dd>
          </div>
        </dl>
      </Section>
      <CTASection />
    </>
  );
}
