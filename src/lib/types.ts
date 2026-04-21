/**
 * Shared domain types. Both mock and live implementations must satisfy these.
 */

export type Platform = "tiktok" | "shopify" | "meta" | "youtube-shorts";

export const PLATFORMS: readonly Platform[] = [
  "tiktok",
  "shopify",
  "meta",
  "youtube-shorts",
] as const;

export const PLATFORM_META: Record<
  Platform,
  {
    label: string;
    aspect: "9:16" | "1:1" | "16:9";
    maxLengthS: number;
    firstFrameRule: string;
    color: string;
  }
> = {
  tiktok: {
    label: "TikTok Shop",
    aspect: "9:16",
    maxLengthS: 60,
    firstFrameRule: "Hook ≤1.5s",
    color: "hsl(330 85% 60%)",
  },
  shopify: {
    label: "Shopify",
    aspect: "1:1",
    maxLengthS: 30,
    firstFrameRule: "Clean product focus",
    color: "hsl(148 70% 45%)",
  },
  meta: {
    label: "Meta Reels",
    aspect: "9:16",
    maxLengthS: 60,
    firstFrameRule: "Hook ≤2s",
    color: "hsl(215 90% 55%)",
  },
  "youtube-shorts": {
    label: "YouTube Shorts",
    aspect: "9:16",
    maxLengthS: 60,
    firstFrameRule: "Hook ≤2s, logo safe zones",
    color: "hsl(0 80% 55%)",
  },
};

export type TemplateId =
  | "problem-solution-v1"
  | "unboxing-reveal-v1"
  | "before-after-v1"
  | "ugc-testimonial-v1";

export interface TemplateInfo {
  id: TemplateId;
  name: string;
  description: string;
  ctrIndex: number;
  cvrIndex: number;
  sampleSize: number;
  source: string;
  preview: string;
}

export interface BrandKit {
  logoUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  tone?: "fun" | "clean" | "luxury" | "bold";
}

export interface ProductInput {
  title: string;
  bullets: string[];
  images: string[];
  rawVideoUrl?: string;
}

export interface ScriptSection {
  kind: "hook" | "body" | "cta";
  text: string;
  durationS: number;
}

export interface PlatformScript {
  platform: Platform;
  sections: ScriptSection[];
  caption: string;
  hashtags: string[];
}

export interface ClaimFinding {
  span: string;
  severity: "block" | "warn";
  rationale: string;
  rewriteSuggestions: string[];
}

export interface RenderOutput {
  id: string;
  platform: Platform;
  templateId: TemplateId;
  videoUrl: string;
  thumbnailUrl: string;
  durationS: number;
  sizeBytes: number;
  aspect: "9:16" | "1:1" | "16:9";
  createdAt: string;
}

export type JobStage =
  | "ingest"
  | "extract"
  | "compose"
  | "moderate_pre"
  | "render"
  | "moderate_post"
  | "deliver";

export type JobStatus = "pending" | "running" | "done" | "failed";

export interface JobEvent {
  stage: JobStage;
  status: JobStatus;
  message?: string;
  progress: number;
}

export interface GenerationJob {
  id: string;
  createdAt: string;
  events: JobEvent[];
  outputs: RenderOutput[];
  claimFindings: ClaimFinding[];
  scripts: PlatformScript[];
}
