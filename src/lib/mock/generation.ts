import type {
  ClaimFinding,
  GenerationJob,
  JobEvent,
  Platform,
  PlatformScript,
  ProductInput,
  RenderOutput,
  TemplateId,
} from "../types";
import { PLATFORM_META } from "../types";
import { sleep } from "../utils";

/**
 * Mock generation pipeline. Simulates the real stages from docs/PRD.md §6.3
 * with realistic timing so the prototype feels right.
 *
 * In live mode this will be replaced by src/lib/api/generation.ts which calls
 * QStash + Remotion Lambda.
 */

const STAGE_PLAN: Array<{ stage: JobEvent["stage"]; ms: number }> = [
  { stage: "ingest", ms: 1500 },
  { stage: "extract", ms: 2500 },
  { stage: "compose", ms: 3500 },
  { stage: "moderate_pre", ms: 1500 },
  { stage: "render", ms: 6000 },
  { stage: "moderate_post", ms: 1200 },
  { stage: "deliver", ms: 800 },
];

export interface GenerateOptions {
  input: ProductInput;
  platforms: Platform[];
  templateId: TemplateId;
  onEvent?: (event: JobEvent) => void;
}

export async function mockGenerate(
  opts: GenerateOptions,
): Promise<GenerationJob> {
  const id = `job_${Math.random().toString(36).slice(2, 10)}`;
  const events: JobEvent[] = [];

  for (const step of STAGE_PLAN) {
    const running: JobEvent = {
      stage: step.stage,
      status: "running",
      progress: 0,
    };
    events.push(running);
    opts.onEvent?.(running);

    const ticks = 4;
    for (let i = 1; i <= ticks; i++) {
      await sleep(step.ms / ticks);
      const progress = Math.round((i / ticks) * 100);
      const tickEvent: JobEvent = {
        stage: step.stage,
        status: i === ticks ? "done" : "running",
        progress,
      };
      opts.onEvent?.(tickEvent);
      if (i === ticks) events.push(tickEvent);
    }
  }

  const scripts = draftScripts(opts.input, opts.platforms);
  const outputs = opts.platforms.map((p) =>
    buildRenderOutput(p, opts.templateId),
  );
  const claimFindings = detectClaims(opts.input);

  return {
    id,
    createdAt: new Date().toISOString(),
    events,
    outputs,
    claimFindings,
    scripts,
  };
}

function draftScripts(
  input: ProductInput,
  platforms: Platform[],
): PlatformScript[] {
  return platforms.map((p) => {
    const meta = PLATFORM_META[p];
    const hookLen = p === "tiktok" ? 1.5 : p === "meta" ? 2 : 2;
    const bodyLen = Math.min(meta.maxLengthS - hookLen - 3, 30);

    return {
      platform: p,
      sections: [
        {
          kind: "hook",
          text:
            p === "tiktok"
              ? `POV: you finally found ${input.title.toLowerCase()}`
              : p === "shopify"
                ? `Meet ${input.title}.`
                : p === "meta"
                  ? `${input.title} — and here's why it matters`
                  : `Day 1 with ${input.title} — honest review`,
          durationS: hookLen,
        },
        {
          kind: "body",
          text:
            input.bullets.slice(0, 3).join(" • ") ||
            "Built for real use. Designed to last.",
          durationS: bodyLen,
        },
        {
          kind: "cta",
          text:
            p === "tiktok"
              ? "Tap the yellow basket 🧺"
              : p === "shopify"
                ? "Shop now"
                : p === "meta"
                  ? "Link in bio"
                  : "Details below",
          durationS: 3,
        },
      ],
      caption: `${input.title}${input.bullets[0] ? ` — ${input.bullets[0]}` : ""}`,
      hashtags:
        p === "tiktok"
          ? ["#TikTokMadeMeBuyIt", "#SmallBusiness", "#Unboxing"]
          : p === "meta"
            ? ["#Reels", "#ShopSmall", "#FoundIt"]
            : p === "youtube-shorts"
              ? ["#Shorts", "#ProductReview"]
              : [],
    };
  });
}

function buildRenderOutput(
  platform: Platform,
  templateId: TemplateId,
): RenderOutput {
  const meta = PLATFORM_META[platform];
  return {
    id: `out_${platform}_${Math.random().toString(36).slice(2, 8)}`,
    platform,
    templateId,
    videoUrl: `/mock/videos/${platform}-${templateId}.mp4`,
    thumbnailUrl: `/mock/thumbs/${platform}-${templateId}.jpg`,
    durationS: Math.min(meta.maxLengthS, 30),
    sizeBytes: 4_800_000,
    aspect: meta.aspect,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Very lightweight mock claim detector. Catches obvious superlatives and
 * regulated-category phrases. Real engine described in PRD §6.6.
 */
function detectClaims(input: ProductInput): ClaimFinding[] {
  const blob = [input.title, ...input.bullets].join("\n").toLowerCase();
  const findings: ClaimFinding[] = [];

  const rules: Array<{
    pattern: RegExp;
    severity: ClaimFinding["severity"];
    rationale: string;
    rewrites: (match: string) => string[];
  }> = [
    {
      pattern: /\b(best|#1|number one|world['’]s best)\b/gi,
      severity: "warn",
      rationale:
        "Unsubstantiated superlative. Platform policies and FTC guidance require claims to be substantiated.",
      rewrites: () => ["top-rated", "customer favorite", "one of the best"],
    },
    {
      pattern: /\b(100% (effective|guaranteed|safe)|guaranteed results)\b/gi,
      severity: "block",
      rationale:
        "Absolute effectiveness claims are prohibited without clinical evidence.",
      rewrites: () => ["designed for reliable results", "built for consistency"],
    },
    {
      pattern: /\b(cures?|treats?|prevents?|heals?|anti-aging)\b/gi,
      severity: "block",
      rationale:
        "Medical / health-benefit claims are restricted across TikTok Shop, Amazon, and FTC guidance.",
      rewrites: () => ["supports", "helps with", "formulated for"],
    },
    {
      pattern: /\b(miracle|magical|life-changing)\b/gi,
      severity: "warn",
      rationale: "Hyperbolic claims commonly flagged as misleading.",
      rewrites: () => ["effective", "standout", "surprisingly good"],
    },
  ];

  for (const rule of rules) {
    for (const match of blob.matchAll(rule.pattern)) {
      findings.push({
        span: match[0],
        severity: rule.severity,
        rationale: rule.rationale,
        rewriteSuggestions: rule.rewrites(match[0]),
      });
      if (findings.length >= 5) break;
    }
    if (findings.length >= 5) break;
  }

  return findings;
}
