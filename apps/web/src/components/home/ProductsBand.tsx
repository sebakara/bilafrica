import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductShot } from "@/components/graphics/ProductShot";
import { useSite } from "@/components/site/SiteContent";

export function ProductsBand() {
  const { chrome } = useSite();
  const band = chrome.bands.products;

  return (
    <section className="bg-navy py-14 text-white sm:py-16 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-aqua">{band.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{band.title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foam">{band.description}</p>
            <p className="mt-4 text-sm text-white">{band.relation}</p>
            <div className="mt-8">
              <Button href={band.href} size="lg" className="bg-brand text-white hover:bg-cobalt">
                {band.action}
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProductShot />
          </div>
        </div>
      </Container>
    </section>
  );
}
