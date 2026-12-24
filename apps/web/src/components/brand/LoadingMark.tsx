import { brandAsset } from "@/components/brand/brandAssets";
import Image from "@/components/ui/Image";
import { useSite } from "@/components/site/SiteContent";

export function LoadingMark() {
  const { chrome } = useSite();

  return (
    <div className="flex flex-col items-center justify-center gap-4" role="status" aria-live="polite">
      <Image
        src={brandAsset("/brand/sizes/mark-64.png")}
        alt=""
        width={64}
        height={64}
        priority
        className="loading-mark h-16 w-auto"
      />
      <p className="text-sm font-semibold tracking-[0.16em] text-muted uppercase">{chrome.routeLoading}</p>
    </div>
  );
}
