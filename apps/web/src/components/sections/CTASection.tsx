import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useSite } from "@/components/site/SiteContent";

type CTASectionProps = {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CTASection({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CTASectionProps) {
  const { chrome } = useSite();
  const heading = title ?? chrome.cta.title;
  const text = description ?? chrome.cta.description;
  const href = primaryHref ?? chrome.cta.primaryHref;
  const label = primaryLabel ?? chrome.cta.primaryLabel;
  return (
    <section className="bg-teal text-white">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{heading}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={href} className="bg-white text-teal hover:bg-tealsoft">
              {label}
            </Button>
            {secondaryHref && secondaryLabel ? (
              <Button href={secondaryHref} variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
