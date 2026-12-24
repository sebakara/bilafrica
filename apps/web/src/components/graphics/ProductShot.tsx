import { cn } from "@/lib/utils";

export function ProductShot({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-lg border border-white/15 bg-navy shadow-[0_24px_60px_rgba(7,21,43,0.35)]", className)}>
      <img
        src="/products/skilfabric-home.png"
        alt="Skilfabric product homepage"
        width={1280}
        height={800}
        className="h-auto w-full transition-transform duration-500 motion-safe:hover:scale-[1.015]"
      />
    </figure>
  );
}
