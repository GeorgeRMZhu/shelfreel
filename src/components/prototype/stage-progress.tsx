import { CheckCircle2, Loader2, Circle } from "lucide-react";
import type { JobEvent, JobStage } from "@/lib/types";
import { cn } from "@/lib/utils";

const STAGE_LABELS: Record<JobStage, string> = {
  ingest: "Upload & scan",
  extract: "Understand inputs",
  compose: "Draft platform scripts",
  moderate_pre: "Safety & claim check",
  render: "Render per platform",
  moderate_post: "Final review",
  deliver: "Deliver",
};

const ORDER: JobStage[] = [
  "ingest",
  "extract",
  "compose",
  "moderate_pre",
  "render",
  "moderate_post",
  "deliver",
];

export function StageProgress({ current }: { current?: JobEvent }) {
  const currentIdx = current ? ORDER.indexOf(current.stage) : -1;

  return (
    <div className="space-y-2">
      {ORDER.map((stage, i) => {
        const isDone =
          i < currentIdx ||
          (i === currentIdx && current?.status === "done") ||
          currentIdx === ORDER.length - 1;
        const isActive = i === currentIdx && current?.status !== "done";

        return (
          <div
            key={stage}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
              isActive && "bg-primary/5",
              isDone && "text-muted-foreground",
            )}
          >
            {isDone ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            ) : isActive ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : (
              <Circle className="h-4 w-4 text-muted-foreground/40" />
            )}
            <span className={cn(isActive && "font-medium text-foreground")}>
              {STAGE_LABELS[stage]}
            </span>
            {isActive && current ? (
              <span className="ml-auto text-xs text-muted-foreground">
                {current.progress}%
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
