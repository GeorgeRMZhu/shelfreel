"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { captureEvent } from "@/lib/analytics/events";

export function HeroCtas() {
  return (
    <div className="mt-8 space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="#waitlist"
          className={buttonVariants({ size: "xl" })}
          onClick={() =>
            captureEvent("hero_cta_click", { cta: "early_access" })
          }
        >
          Get beta invite
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/prototype"
          className="text-sm font-medium text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
          onClick={() => captureEvent("hero_cta_click", { cta: "live_demo" })}
        >
          Or preview the live demo
        </Link>
      </div>
      <p className="text-xs text-muted-foreground">
        30 closed-beta spots this month.
      </p>
    </div>
  );
}
