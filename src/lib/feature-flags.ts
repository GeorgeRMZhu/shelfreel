/**
 * Feature flags — the switchboard between prototype (mock) and production (live).
 *
 * Prototype mode (FEATURE_MODE=mock, the default) uses fake implementations in
 * src/lib/mock/. As real services come online in Phase 1, flip each feature
 * individually to "live" here without touching UI code.
 *
 * See docs/DECISIONS.md ADR-004 for rationale.
 */

import { getPublicSiteUrl } from "./site-url";

export type FeatureMode = "mock" | "live";

const globalMode: FeatureMode =
  (process.env.FEATURE_MODE as FeatureMode | undefined) ?? "mock";

type FeatureKey =
  | "auth"
  | "upload"
  | "scriptCompose"
  | "render"
  | "moderation"
  | "claimCheck"
  | "billing"
  | "waitlist";

const overrides: Partial<Record<FeatureKey, FeatureMode>> = {
  // Explicit per-feature overrides. Examples for when we start migrating:
  // render: "live",
  // claimCheck: "live",
};

export function modeFor(feature: FeatureKey): FeatureMode {
  return overrides[feature] ?? globalMode;
}

export function isMock(feature: FeatureKey): boolean {
  return modeFor(feature) === "mock";
}

export function isLive(feature: FeatureKey): boolean {
  return modeFor(feature) === "live";
}

export const APP_URL = getPublicSiteUrl();
