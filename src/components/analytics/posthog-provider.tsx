"use client";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const posthogHost =
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

let posthogInitialized = false;

function ensurePosthogInit() {
  if (typeof window === "undefined" || !posthogKey || posthogInitialized) {
    return;
  }
  posthog.init(posthogKey, {
    api_host: posthogHost,
    person_profiles: "identified_only",
    // Custom $pageview is sent from PosthogPageView (App Router); keeps charts accurate.
    capture_pageview: false,
    capture_pageleave: true,
  });
  posthogInitialized = true;
}

ensurePosthogInit();

export function PosthogAnalyticsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!posthogKey) {
    return <>{children}</>;
  }

  ensurePosthogInit();

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
