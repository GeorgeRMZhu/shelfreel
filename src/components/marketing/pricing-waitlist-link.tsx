"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { captureEvent } from "@/lib/analytics/events";

export function PricingWaitlistLink({
  tier,
  highlighted,
}: {
  tier: "free" | "pro" | "business";
  highlighted?: boolean;
}) {
  return (
    <Link
      href="#waitlist"
      className={cn(
        buttonVariants({
          variant: highlighted ? "primary" : "outline",
        }),
        "mt-6 w-full",
      )}
      onClick={() => captureEvent("pricing_cta_click", { tier })}
    >
      Join waitlist
    </Link>
  );
}
