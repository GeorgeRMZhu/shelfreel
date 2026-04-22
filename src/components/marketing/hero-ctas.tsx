"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { captureEvent } from "@/lib/analytics/events";

export function HeroCtas() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Link
        href="#waitlist"
        className={buttonVariants({ size: "xl" })}
        onClick={() =>
          captureEvent("hero_cta_click", { cta: "early_access" })
        }
      >
        Get early access
        <ArrowRight className="h-4 w-4" />
      </Link>
      <Link
        href="/prototype"
        className={buttonVariants({ size: "xl", variant: "outline" })}
        onClick={() => captureEvent("hero_cta_click", { cta: "live_demo" })}
      >
        Try the live demo
      </Link>
    </div>
  );
}
