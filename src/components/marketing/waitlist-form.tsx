"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { PLATFORMS, PLATFORM_META, type Platform } from "@/lib/types";
import { captureEvent } from "@/lib/analytics/events";
import { Loader2, CheckCircle2, ChevronDown } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [vertical, setVertical] = useState("");
  const [platforms, setPlatforms] = useState<Platform[]>([...PLATFORMS]);
  const [showOptional, setShowOptional] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [position, setPosition] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function togglePlatform(p: Platform) {
    setPlatforms((curr) =>
      curr.includes(p) ? curr.filter((x) => x !== p) : [...curr, p],
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) {
      setError("Email required");
      captureEvent("waitlist_submit", { outcome: "fail" });
      return;
    }
    setError(null);
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          vertical: vertical.trim() || undefined,
          platforms,
        }),
      });
      const data: unknown = await res.json();
      if (!res.ok) {
        const msg =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof (data as { error: unknown }).error === "string"
            ? (data as { error: string }).error
            : "Something went wrong";
        throw new Error(msg);
      }
      if (
        typeof data !== "object" ||
        data === null ||
        !("position" in data) ||
        typeof (data as { position: unknown }).position !== "number"
      ) {
        throw new Error("Unexpected response");
      }
      setPosition((data as { position: number }).position);
      setState("done");
      captureEvent("waitlist_submit", { outcome: "ok" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("idle");
      captureEvent("waitlist_submit", { outcome: "fail" });
    }
  }

  if (state === "done" && position !== null) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl">You&apos;re on the list.</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Position #{position}. We&apos;ll email you as the beta opens.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          Want early access? Reply to the confirmation email and tell us which platform is
          killing you most right now — that unlocks a concierge slot.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-border/70 bg-card p-6 md:p-8 shadow-sm"
    >
      <div>
        <h3 className="font-display text-2xl tracking-tight">Get beta invite</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          30 closed-beta spots this month. First 50 signups get 50% off Pro
          for life.
        </p>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">Work email</label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@yourstore.com"
          required
        />
      </div>

      <div className="rounded-lg border border-border/70 px-3 py-2">
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-medium"
          onClick={() => setShowOptional((v) => !v)}
          aria-expanded={showOptional}
        >
          Optional details (helps us prioritize your use case)
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${showOptional ? "rotate-180" : ""}`}
          />
        </button>

        {showOptional ? (
          <div className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                What do you sell?
              </label>
              <Input
                value={vertical}
                onChange={(e) => setVertical(e.target.value)}
                placeholder="e.g. beauty, home goods, 3C"
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Which platforms do you sell on?
              </p>
              <div className="flex flex-wrap gap-3">
                {PLATFORMS.map((p) => (
                  <Checkbox
                    key={p}
                    checked={platforms.includes(p)}
                    onChange={() => togglePlatform(p)}
                    label={
                      <Badge variant="outline" className="h-7 px-2.5">
                        {PLATFORM_META[p].label}
                      </Badge>
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="w-full md:w-auto"
        disabled={state === "loading"}
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
          </>
        ) : (
          "Get beta invite"
        )}
      </Button>

      <p className="text-xs text-muted-foreground">
        No spam. One email when we launch, one when we want your feedback.
      </p>
    </form>
  );
}
