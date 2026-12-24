import Link from "@/components/ui/AppLink";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductVisual } from "@/components/graphics/ProductVisual";
import { useSite } from "@/components/site/SiteContent";

export function SelectedWork() {
  const { chrome, pages } = useSite();
  const band = chrome.bands.selectedWork;
  const product = pages.products;

  return (
    <Section tone="white">
      <SectionHeader eyebrow={band.eyebrow} title={band.title} description={band.description} />
      <article className="mt-12 grid gap-10 border-t border-line pt-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-brand">{product.relation}</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight">
            <Link href="/products" className="hover:text-brand">
              {product.name}
            </Link>
          </h3>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold">Challenge</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{product.challenge}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Approach</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{product.approach}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Technology</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{product.technology}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Outcome</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{product.outcome}</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-5">
          <ProductVisual />
        </div>
      </article>
    </Section>
  );
}
