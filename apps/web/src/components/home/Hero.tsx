import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OrbitalField } from "@/components/graphics/OrbitalField";
import { useSite } from "@/components/site/SiteContent";

export function Hero() {
  const { site, chrome } = useSite();
  const hero = chrome.hero;
  const split = hero.line.includes(". ") ? hero.line.indexOf(". ") + 1 : -1;

  return (
    <section className="bg-ink text-white">
      <Container className="grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] lg:py-20">
        <div>
          <p className="text-sm font-medium text-aqua">{site.name}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.05]">
            {split > 0 ? (
              <>
                <span className="block">{hero.line.slice(0, split)}</span>{" "}
                <span className="block text-aqua">{hero.line.slice(split + 1)}</span>
              </>
            ) : (
              hero.line
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foam">{hero.description}</p>
          <p className="mt-5 text-sm font-medium text-white">{site.slogan}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={hero.primaryHref} size="lg" className="bg-brand text-white hover:bg-cobalt">
              {hero.primaryLabel}
            </Button>
            <Button href={hero.secondaryHref} variant="outline" size="lg" className="border-white/35 bg-transparent text-white hover:bg-white/10">
              {hero.secondaryLabel}
            </Button>
          </div>
        </div>
        <OrbitalField />
      </Container>
    </section>
  );
}
