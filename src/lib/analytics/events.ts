"use client";

import posthog from "posthog-js";

export function captureEvent(
  name: string,
  properties?: Record<string, string | number | boolean | undefined>,
): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  try {
    posthog.capture(name, properties);
  } catch {
    // ignore
  }
}
