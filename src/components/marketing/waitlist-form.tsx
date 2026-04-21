"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { PLATFORMS, PLATFORM_META, type Platform } from "@/lib/types";
import { submitWaitlist } from "@/lib/api/waitlist";
import { Loader2, CheckCircle2 } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [platforms, setPlatforms] = useState<Platform[]>([...PLATFORMS]);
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
      return;
    }
    setError(null);
    setState("loading");
    try {
      const res = await submitWaitlist({
        email: email.trim(),
        role: role.trim() || undefined,
        platforms,
        source: "landing",
      });
      setPosition(res.position);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("idle");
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
        <h3 className="font-display text-2xl tracking-tight">Get early access</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Join {173 + 42} sellers on the waitlist. First 50 get 50% off Pro for life.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">Email</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@yourstore.com"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            What do you sell? (optional)
          </label>
          <Input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. beauty, home goods, 3C"
          />
        </div>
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
            <Loader2 className="h-4 w-4 animate-spin" /> Joining…
          </>
        ) : (
          "Join the waitlist"
        )}
      </Button>

      <p className="text-xs text-muted-foreground">
        No spam. One email when we launch, one when we want your feedback.
      </p>
    </form>
  );
}
