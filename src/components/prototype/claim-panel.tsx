import { AlertTriangle, ShieldCheck, XOctagon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ClaimFinding } from "@/lib/types";

export function ClaimPanel({ findings }: { findings: ClaimFinding[] }) {
  if (findings.length === 0) {
    return (
      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
        <div className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          No restricted claims detected
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          We scanned against TikTok Shop, Amazon, and FTC rule packs.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-sm">
          {findings.length} issue{findings.length === 1 ? "" : "s"} flagged
        </h4>
        <Button size="sm" variant="outline">
          Apply all suggested rewrites
        </Button>
      </div>

      {findings.map((f, i) => (
        <div
          key={i}
          className={
            f.severity === "block"
              ? "rounded-lg border border-destructive/30 bg-destructive/5 p-4"
              : "rounded-lg border border-amber-500/30 bg-amber-500/5 p-4"
          }
        >
          <div className="flex items-start gap-2.5">
            {f.severity === "block" ? (
              <XOctagon className="mt-0.5 h-4 w-4 text-destructive" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
            )}
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <code className="rounded bg-background px-1.5 py-0.5 text-xs font-semibold">
                  “{f.span}”
                </code>
                <Badge
                  variant={f.severity === "block" ? "danger" : "warn"}
                  className="uppercase"
                >
                  {f.severity}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{f.rationale}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                {f.rewriteSuggestions.map((r) => (
                  <button
                    key={r}
                    className="rounded-full border border-border px-2.5 py-1 transition-colors hover:border-primary hover:text-primary"
                  >
                    → {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
