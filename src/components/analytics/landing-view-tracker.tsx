"use client";

import { useEffect } from "react";
import { captureEvent } from "@/lib/analytics/events";

export function LandingViewTracker() {
  useEffect(() => {
    captureEvent("landing_view");
  }, []);
  return null;
}
