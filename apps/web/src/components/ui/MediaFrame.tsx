import Image from "@/components/ui/Image";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function MediaFrame({ src, alt, className, priority = false }: MediaFrameProps) {
  if (!src) return null;

  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-canvas", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
