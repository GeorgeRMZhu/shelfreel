import { cn } from "@/lib/utils";
import type { Platform } from "@/lib/types";
import { PLATFORM_META } from "@/lib/types";

interface PlatformPreviewProps {
  platform: Platform;
  className?: string;
  /**
   * Optional override for the preview frame's aspect ratio. Useful in
   * marketing grids where we want all platform mocks to share a uniform
   * footprint even though their real renders differ (e.g. Shopify is 1:1
   * natively). The aspect-ratio label under the card always reflects the
   * real platform spec from PLATFORM_META, so the label stays truthful.
   */
  frameAspect?: "9:16" | "1:1" | "16:9";
}

export function PlatformPreview({
  platform,
  className,
  frameAspect = "9:16",
}: PlatformPreviewProps) {
  const meta = PLATFORM_META[platform];
  const aspectClass =
    frameAspect === "9:16"
      ? "aspect-[9/16]"
      : frameAspect === "1:1"
        ? "aspect-square"
        : "aspect-video";

  const copy: Record<Platform, { hook: string; body: string; cta: string }> = {
    tiktok: {
      hook: "POV: you finally found the perfect…",
      body: "• Built to last\n• 12-hour battery\n• Tested daily",
      cta: "Tap the yellow basket 🧺",
    },
    shopify: {
      hook: "Meet the Aurora Bottle.",
      body: "Stainless. Leak-proof. 24h cold.",
      cta: "Shop now",
    },
    meta: {
      hook: "This is why it matters.",
      body: "Switched after 6 months — honest review.",
      cta: "Link in bio",
    },
    "youtube-shorts": {
      hook: "Day 1 with Aurora — honest review",
      body: "3 days in. Here's what I actually think.",
      cta: "Full review below",
    },
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{meta.label}</span>
        <span>{meta.aspect} · ≤{meta.maxLengthS}s</span>
      </div>
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border/70 shadow-lg",
          aspectClass,
        )}
        style={{
          background: `linear-gradient(160deg, ${meta.color}, hsl(240 10% 12%))`,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(at_30%_20%,white_0,transparent_55%)] opacity-10" />
        <div className="relative flex h-full flex-col justify-between p-4 text-white">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider opacity-70">
            <span className="h-1.5 w-1.5 rounded-full bg-white" /> LIVE SAMPLE
          </div>

          <div className="space-y-3 text-sm leading-snug">
            <p className="font-display text-xl font-semibold drop-shadow">
              {copy[platform].hook}
            </p>
            <pre className="whitespace-pre-wrap font-sans text-[12px] opacity-85">
              {copy[platform].body}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">
              {copy[platform].cta}
            </div>
            <div className="text-[10px] opacity-60">{meta.firstFrameRule}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
