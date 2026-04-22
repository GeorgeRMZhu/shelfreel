"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ImagePlus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { StageProgress } from "@/components/prototype/stage-progress";
import { ClaimPanel } from "@/components/prototype/claim-panel";
import { OutputCard } from "@/components/prototype/output-card";
import {
  PLATFORMS,
  PLATFORM_META,
  type GenerationJob,
  type JobEvent,
  type Platform,
  type TemplateId,
} from "@/lib/types";
import { TEMPLATES } from "@/lib/templates";
import { generateVideos } from "@/lib/api/generation";
import { captureEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

type Step = "info" | "template" | "platforms" | "generating" | "results";

const STEP_INDEX: Record<Step, number> = {
  info: 1,
  template: 2,
  platforms: 3,
  generating: 4,
  results: 5,
};

const SAMPLE_PRODUCT = {
  title: "Aurora Insulated Bottle",
  bullets: [
    "24 hours cold, 12 hours hot",
    "Leak-proof lid, one-hand open",
    "Cures dehydration instantly",
  ].join("\n"),
};

export default function PrototypePage() {
  const [step, setStep] = useState<Step>("info");
  const [title, setTitle] = useState(SAMPLE_PRODUCT.title);
  const [bullets, setBullets] = useState(SAMPLE_PRODUCT.bullets);
  const [templateId, setTemplateId] = useState<TemplateId>(
    "problem-solution-v1",
  );
  const [platforms, setPlatforms] = useState<Platform[]>([...PLATFORMS]);
  const [currentEvent, setCurrentEvent] = useState<JobEvent | undefined>(
    undefined,
  );
  const [result, setResult] = useState<GenerationJob | null>(null);

  function togglePlatform(p: Platform) {
    setPlatforms((curr) =>
      curr.includes(p) ? curr.filter((x) => x !== p) : [...curr, p],
    );
  }

  useEffect(() => {
    captureEvent("prototype_step_enter", { step_index: STEP_INDEX[step] });
  }, [step]);

  function goToTemplate() {
    captureEvent("prototype_step_complete", { step_index: 1 });
    setStep("template");
  }

  function goToPlatforms() {
    captureEvent("prototype_step_complete", { step_index: 2 });
    setStep("platforms");
  }

  async function onGenerate() {
    captureEvent("prototype_step_complete", { step_index: 3 });
    setStep("generating");
    setResult(null);
    setCurrentEvent(undefined);
    const job = await generateVideos({
      input: {
        title,
        bullets: bullets
          .split("\n")
          .map((b) => b.trim())
          .filter(Boolean),
        images: [],
      },
      platforms,
      templateId,
      onEvent: (ev) => setCurrentEvent(ev),
    });
    setResult(job);
    captureEvent("prototype_step_complete", { step_index: 4 });
    setStep("results");
  }

  function reset() {
    if (step === "results") {
      captureEvent("prototype_step_complete", { step_index: 5 });
    }
    setStep("info");
    setResult(null);
    setCurrentEvent(undefined);
  }

  return (
    <div className="container max-w-6xl py-10">
      <StepHeader step={step} />

      {step === "info" && (
        <InfoStep
          title={title}
          bullets={bullets}
          onTitle={setTitle}
          onBullets={setBullets}
          onNext={goToTemplate}
        />
      )}

      {step === "template" && (
        <TemplateStep
          selected={templateId}
          onSelect={setTemplateId}
          onBack={() => setStep("info")}
          onNext={goToPlatforms}
        />
      )}

      {step === "platforms" && (
        <PlatformStep
          selected={platforms}
          onToggle={togglePlatform}
          onBack={() => setStep("template")}
          onNext={onGenerate}
        />
      )}

      {step === "generating" && (
        <GeneratingStep currentEvent={currentEvent} platforms={platforms} />
      )}

      {step === "results" && result && (
        <ResultsStep job={result} onReset={reset} />
      )}
    </div>
  );
}

function StepHeader({ step }: { step: Step }) {
  const STEPS: { id: Step; label: string }[] = [
    { id: "info", label: "Product" },
    { id: "template", label: "Template" },
    { id: "platforms", label: "Platforms" },
    { id: "generating", label: "Generate" },
    { id: "results", label: "Results" },
  ];
  const currentIdx = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="mb-8">
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        Create a new video
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Five steps. Under 90 seconds. Four platform-native outputs.
      </p>

      <ol className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        {STEPS.map((s, i) => {
          const isActive = s.id === step;
          const isDone = i < currentIdx;
          return (
            <li key={s.id} className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-6 min-w-6 items-center justify-center rounded-full px-2 font-medium",
                  isActive && "bg-primary text-primary-foreground",
                  isDone && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
                  !isActive && !isDone && "bg-secondary text-muted-foreground",
                )}
              >
                {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className={cn(isActive && "text-foreground font-medium")}>
                {s.label}
              </span>
              {i < STEPS.length - 1 ? (
                <span className="text-muted-foreground/50">/</span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function InfoStep({
  title,
  bullets,
  onTitle,
  onBullets,
  onNext,
}: {
  title: string;
  bullets: string;
  onTitle: (v: string) => void;
  onBullets: (v: string) => void;
  onNext: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tell us about your product</CardTitle>
        <p className="text-sm text-muted-foreground">
          We&apos;ll auto-draft a hook, body, and CTA per platform from this. You can edit
          everything before generating.
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Product title
            </label>
            <Input
              value={title}
              onChange={(e) => onTitle(e.target.value)}
              placeholder="e.g. Aurora Insulated Bottle"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Images
            </label>
            <button
              type="button"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-dashed border-input text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ImagePlus className="h-4 w-4" />
              Drop or select 3–8 images
              <span className="text-[10px]">(mock — skipped in prototype)</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            Selling points (one per line, 3–5 ideal)
          </label>
          <Textarea
            value={bullets}
            onChange={(e) => onBullets(e.target.value)}
            rows={5}
            placeholder="24 hours cold&#10;Leak-proof lid&#10;Dishwasher safe"
          />
          <p className="text-xs text-muted-foreground">
            Tip: include one strong benefit and one concrete proof point. The claim checker will flag anything risky before you publish.
          </p>
        </div>
      </CardContent>
      <div className="flex items-center justify-end gap-2 p-6 pt-0">
        <Button onClick={onNext} size="lg">
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}

function TemplateStep({
  selected,
  onSelect,
  onBack,
  onNext,
}: {
  selected: TemplateId;
  onSelect: (id: TemplateId) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Pick a template</CardTitle>
          <p className="text-sm text-muted-foreground">
            Each pattern comes with a benchmark CTR/CVR from public creative
            research. Pick by outcome, not by vibe.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TEMPLATES.map((t) => {
              const active = selected === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelect(t.id)}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border border-border/70 bg-card p-0 text-left transition-all",
                    active &&
                      "border-primary ring-2 ring-primary/40 shadow-md",
                  )}
                >
                  <div
                    className="h-28 w-full"
                    style={{ background: t.preview }}
                  />
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{t.name}</h4>
                      <Badge variant="success" className="text-[10px]">
                        CTR +{t.ctrIndex - 100}%
                      </Badge>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                      {t.description}
                    </p>
                    <p className="mt-3 text-[10px] text-muted-foreground">
                      n={t.sampleSize.toLocaleString()} · {t.source}
                    </p>
                  </div>
                  {active ? (
                    <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-primary" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button onClick={onNext} size="lg">
          Continue <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function PlatformStep({
  selected,
  onToggle,
  onBack,
  onNext,
}: {
  selected: Platform[];
  onToggle: (p: Platform) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Where should this post?</CardTitle>
          <p className="text-sm text-muted-foreground">
            We&apos;ll render {selected.length} independent video
            {selected.length === 1 ? "" : "s"} — tuned to each platform&apos;s
            rules.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PLATFORMS.map((p) => {
              const meta = PLATFORM_META[p];
              const active = selected.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => onToggle(p)}
                  className={cn(
                    "relative rounded-xl border border-border/70 bg-card p-4 text-left transition-all",
                    active &&
                      "border-primary ring-2 ring-primary/40 shadow-md",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: meta.color }}
                      />
                      <span className="font-medium">{meta.label}</span>
                    </div>
                    <Checkbox
                      checked={active}
                      onChange={() => onToggle(p)}
                    />
                  </div>
                  <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                    <div>
                      Aspect: <span className="text-foreground">{meta.aspect}</span>
                    </div>
                    <div>
                      Max length:{" "}
                      <span className="text-foreground">{meta.maxLengthS}s</span>
                    </div>
                    <div>
                      Rule:{" "}
                      <span className="text-foreground">{meta.firstFrameRule}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button
          onClick={onNext}
          size="lg"
          disabled={selected.length === 0}
        >
          <Sparkles className="h-4 w-4" />
          Generate {selected.length} video{selected.length === 1 ? "" : "s"}
        </Button>
      </div>
    </div>
  );
}

function GeneratingStep({
  currentEvent,
  platforms,
}: {
  currentEvent?: JobEvent;
  platforms: Platform[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Generating your videos</CardTitle>
        <p className="text-sm text-muted-foreground">
          Running the full pipeline on {platforms.length} platform
          {platforms.length === 1 ? "" : "s"}. This is a simulation — no real
          video is rendered in the prototype.
        </p>
      </CardHeader>
      <CardContent className="grid gap-8 md:grid-cols-[1.1fr_1fr]">
        <StageProgress current={currentEvent} />

        <div className="rounded-xl bg-secondary/40 p-5">
          <h4 className="font-display text-sm">What&apos;s happening</h4>
          <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              LLM drafts a distinct hook / body / CTA for each platform.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              Claim checker runs before render, not after (no wasted compute).
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              Each platform renders as an independent pass — aspect, length,
              pacing, safe zones.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              Safety re-check on sampled frames before delivery.
            </li>
          </ul>
          <p className="mt-4 text-[11px] text-muted-foreground">
            P50 target: 90s. P95 target: 3 min.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ResultsStep({
  job,
  onReset,
}: {
  job: GenerationJob;
  onReset: () => void;
}) {
  const scriptByPlatform = new Map(
    job.scripts.map((s) => [s.platform, s] as const),
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge variant="success" className="mb-2">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Rendered
          </Badge>
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            {job.outputs.length} platform-native video
            {job.outputs.length === 1 ? "" : "s"} ready
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Job <code className="text-xs">{job.id}</code> · rendered{" "}
            {new Date(job.createdAt).toLocaleTimeString()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onReset}>
            <RotateCcw className="h-4 w-4" /> New project
          </Button>
          <Button>Download all</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Claim safety check</CardTitle>
          <p className="text-sm text-muted-foreground">
            TikTok Shop + Amazon + FTC rule packs. Warnings let you post;
            blocks should be rewritten.
          </p>
        </CardHeader>
        <CardContent>
          <ClaimPanel findings={job.claimFindings} />
        </CardContent>
      </Card>

      <div>
        <h3 className="mb-4 font-display text-lg">Platform outputs</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {job.outputs.map((out) => {
            const script = scriptByPlatform.get(out.platform);
            if (!script) return null;
            return (
              <OutputCard key={out.id} output={out} script={script} />
            );
          })}
        </div>
      </div>
    </div>
  );
}
