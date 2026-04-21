import { Download, Play, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, formatDuration } from "@/lib/utils";
import type { PlatformScript, RenderOutput } from "@/lib/types";
import { PLATFORM_META } from "@/lib/types";

interface OutputCardProps {
  output: RenderOutput;
  script: PlatformScript;
}

export function OutputCard({ output, script }: OutputCardProps) {
  const meta = PLATFORM_META[output.platform];
  const aspectClass =
    output.aspect === "9:16"
      ? "aspect-[9/16]"
      : output.aspect === "1:1"
        ? "aspect-square"
        : "aspect-video";

  return (
    <div className="rounded-xl border border-border/70 bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: meta.color }}
          />
          <span className="font-medium">{meta.label}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Badge variant="outline" className="text-[10px]">
            {output.aspect}
          </Badge>
          <Badge variant="outline" className="text-[10px]">
            {formatDuration(output.durationS)}
          </Badge>
        </div>
      </div>

      <div
        className={cn(
          "relative overflow-hidden rounded-lg border border-border/70",
          aspectClass,
        )}
        style={{
          background: `linear-gradient(160deg, ${meta.color}, hsl(240 10% 10%))`,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(at_30%_20%,white_0,transparent_55%)] opacity-10" />
        <button
          className="absolute inset-0 flex items-center justify-center text-white/90 transition-opacity hover:opacity-100"
          type="button"
          aria-label="Play preview"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/40 backdrop-blur">
            <Play className="h-6 w-6" fill="currentColor" />
          </div>
        </button>
        <div className="absolute inset-x-3 bottom-3 space-y-1.5 text-white">
          <p className="font-display text-sm font-semibold leading-tight drop-shadow">
            {script.sections[0]?.text}
          </p>
          <p className="text-[11px] opacity-80">{script.sections[2]?.text}</p>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <div className="rounded-md bg-secondary/60 p-2.5 text-xs">
          <div className="mb-1 text-[10px] uppercase tracking-wider text-muted-foreground">
            Auto-caption
          </div>
          <p className="leading-snug">{script.caption}</p>
          {script.hashtags.length > 0 ? (
            <p className="mt-1.5 text-muted-foreground">
              {script.hashtags.join(" ")}
            </p>
          ) : null}
        </div>

        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1">
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
          <Button size="sm" variant="ghost" className="flex-1">
            <Share2 className="h-3.5 w-3.5" />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}
