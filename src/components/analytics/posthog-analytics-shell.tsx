"use client";

import { Suspense } from "react";
import { PosthogPageView } from "@/components/analytics/posthog-pageview";
import { PosthogAnalyticsProvider } from "@/components/analytics/posthog-provider";

export function PosthogAnalyticsShell({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    return <>{children}</>;
  }

  return (
    <PosthogAnalyticsProvider>
      <Suspense fallback={null}>
        <PosthogPageView />
      </Suspense>
      {children}
    </PosthogAnalyticsProvider>
  );
}
