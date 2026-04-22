"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { usePostHog } from "posthog-js/react";
import { useEffect } from "react";

/**
 * Sends $pageview on route changes so PostHog default dashboards (DAU, retention, etc.) work.
 */
export function PosthogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const posthogClient = usePostHog();

  useEffect(() => {
    if (!pathname || !posthogClient) return;
    const qs = searchParams?.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;
    posthogClient.capture("$pageview", {
      $current_url: `${window.location.origin}${url}`,
    });
  }, [pathname, searchParams, posthogClient]);

  return null;
}
