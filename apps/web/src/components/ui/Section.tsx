import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const tones = {
  white: "bg-white text-body",
  canvas: "bg-canvas text-body",
  ice: "bg-ice text-body",
  dew: "bg-dew text-body",
  mist: "bg-mist text-body",
  soft: "bg-soft text-body",
  tealsoft: "bg-tealsoft text-body",
  dark: "bg-ink text-white",
  navy: "bg-navy text-white",
  brand: "bg-brand text-white",
  teal: "bg-teal text-white",
} as const;

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
};

export function Section({ id, className, children, tone = "white" }: SectionProps) {
  return (
    <section id={id} className={cn("py-14 sm:py-16 lg:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}
