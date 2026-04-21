import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  Upload,
  Wand2,
  Share2,
} from "lucide-react";
import { MarketingNav } from "@/components/marketing/nav";
import { PlatformPreview } from "@/components/marketing/platform-preview";
import { WaitlistForm } from "@/components/marketing/waitlist-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PLATFORMS } from "@/lib/types";
import { TEMPLATES } from "@/lib/templates";

export default function LandingPage() {
  return (
    <>
      <MarketingNav />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 mesh-bg" aria-hidden />
        <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />

        <div className="container relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="animate-fade-in">
            <Badge variant="outline" className="mb-5 h-7 px-3 text-xs">
              <Sparkles className="mr-1.5 h-3 w-3" />
              Now inviting beta sellers
            </Badge>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              One product.{" "}
              <span className="gradient-text">Every channel.</span>{" "}
              <span className="whitespace-nowrap">90 seconds.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              ShelfReel turns product photos into platform-native video for
              TikTok Shop, Shopify, Meta Reels, and YouTube Shorts — rendered
              independently per platform, not re-cropped. Built for DTC sellers
              who ship across channels and can&apos;t hire a video team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#waitlist"
                className={buttonVariants({ size: "xl" })}
              >
                Get early access
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/prototype"
                className={buttonVariants({ size: "xl", variant: "outline" })}
              >
                Try the live demo
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                4 platforms at launch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Claim-safety checks built in
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Export-ready MP4s
              </span>
            </div>
          </div>

          {/* Hero asset: 4 platform previews */}
          <div className="relative grid grid-cols-2 gap-4 md:gap-5">
            {PLATFORMS.map((p, i) => (
              <div
                key={p}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <PlatformPreview platform={p} />
              </div>
            ))}
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-[40px] bg-gradient-to-br from-primary/10 via-transparent to-transparent blur-2xl" />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-b border-border/60 py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4">
              How it works
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              From product photo to 4 posted videos before your coffee&apos;s cold.
            </h2>
            <p className="mt-4 text-muted-foreground">
              No prompts to write. No editing. No reformatting. The pipeline
              runs in the background — you review and publish.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-4">
            <StepCard
              icon={<Upload className="h-5 w-5" />}
              step="01"
              title="Upload"
              body="Drop in product images or a rough clip. Paste a title and 3 bullets."
            />
            <StepCard
              icon={<Wand2 className="h-5 w-5" />}
              step="02"
              title="Pick a template"
              body="Every template labeled with benchmark CTR/CVR. No guessing."
            />
            <StepCard
              icon={<Layers className="h-5 w-5" />}
              step="03"
              title="Generate"
              body="Independent renders per platform — aspect, length, hooks tuned to each."
            />
            <StepCard
              icon={<Share2 className="h-5 w-5" />}
              step="04"
              title="Export & post"
              body="Download MP4s plus per-platform captions and hashtags. Done."
            />
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="border-b border-border/60 bg-secondary/30 py-20 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <Badge variant="outline" className="mb-4">
              Why ShelfReel
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Built for sellers on every channel, not creators on one.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Generic editors make you do the multi-platform math. Platform-
              native tools keep you trapped in one ecosystem. We do the opposite.
            </p>
          </div>

          <div className="space-y-5">
            <FeatureCard
              icon={<Layers className="h-5 w-5" />}
              title="Platform-native, not crop-and-pray"
              body="Each platform gets its own edit — aspect ratio, pacing, hook, first-frame rule, safe zones. Your TikTok video isn&apos;t just your Shopify video squeezed into 9:16."
            />
            <FeatureCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Claim safety before you post"
              body="We flag restricted claims (TikTok Shop + Amazon + FTC) and suggest compliant rewrites. Fewer takedowns, zero guessing."
            />
            <FeatureCard
              icon={<Clock className="h-5 w-5" />}
              title="90 seconds to first preview"
              body="The pipeline runs ingest → script → moderate → render → deliver in parallel. P50 under a minute and a half."
            />
            <FeatureCard
              icon={<Sparkles className="h-5 w-5" />}
              title="Templates labeled by outcome, not vibe"
              body="Every template carries a benchmark CTR/CVR index from public creative research. Pick by what converts."
            />
          </div>
        </div>
      </section>

      {/* PLATFORMS STRIP */}
      <section id="platforms" className="border-b border-border/60 py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4">
              Platforms at launch
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              One render pass per platform. No compromises.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {PLATFORMS.map((p) => (
              <PlatformPreview key={p} platform={p} />
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            Amazon and Etsy in v1.1. Mainland CN platforms (Douyin / Taobao /
            小红书) are intentionally out of scope.
          </p>
        </div>
      </section>

      {/* TEMPLATES */}
      <section className="border-b border-border/60 bg-secondary/30 py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4">
              Conversion templates
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Patterns that sell, labeled with the data.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Four proven short-form patterns at launch. Eight by v1.1. Every
              template carries a benchmark from public creative research.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TEMPLATES.map((t) => (
              <Card key={t.id} className="overflow-hidden">
                <div
                  className="h-32 w-full"
                  style={{ background: t.preview }}
                  aria-hidden
                />
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{t.name}</CardTitle>
                    <Badge variant="success">CTR +{t.ctrIndex - 100}%</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{t.description}</p>
                  <div className="mt-4 text-xs text-muted-foreground">
                    n={t.sampleSize.toLocaleString()} · {t.source}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-b border-border/60 py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-4">
              Pricing
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Start free. Upgrade when the videos are working.
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
            <PriceCard
              name="Free"
              price="$0"
              tagline="Try it, export with watermark."
              features={[
                "3 videos / month",
                "720p, watermarked",
                "≤15s, 1 variant",
                "All 4 platforms",
              ]}
            />
            <PriceCard
              highlighted
              name="Pro"
              price="$19"
              suffix="/mo"
              tagline="For active multi-channel sellers."
              features={[
                "50 videos / month",
                "1080p, no watermark",
                "≤60s, 2 variants per job",
                "Claim checker + rewrites",
                "Priority render queue",
              ]}
            />
            <PriceCard
              name="Business"
              price="$49"
              suffix="/mo"
              tagline="Catalogs and teams-of-one."
              features={[
                "200 videos / month",
                "1080p, up to 90s",
                "Batch catalog (early access)",
                "Brand kit library",
                "Email support",
              ]}
            />
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            AI-generated image-to-video arrives in v1.1 with separate credit pricing.
          </p>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" className="py-20 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <Badge variant="outline" className="mb-4">
              Early access
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Help us build it. Get rewarded for going first.
            </h2>
            <p className="mt-4 text-muted-foreground">
              We&apos;re inviting 30 sellers into a closed beta. Beta users get 50%
              off Pro for life and direct access to the founder.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-500" />
                Concierge setup for your first 5 videos
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-500" />
                Your feedback shapes v1.0 scope
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-500" />
                50% off Pro for life (locked if you sign up during beta)
              </li>
            </ul>
          </div>

          <WaitlistForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground md:flex-row">
          <div>© 2026 ShelfReel. Multi-platform AI video for e-commerce.</div>
          <div className="flex items-center gap-5">
            <Link href="/prototype" className="hover:text-foreground">
              Live prototype
            </Link>
            <Link href="#pricing" className="hover:text-foreground">
              Pricing
            </Link>
            <Link href="#waitlist" className="hover:text-foreground">
              Waitlist
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

function StepCard({
  icon,
  step,
  title,
  body,
}: {
  icon: React.ReactNode;
  step: string;
  title: string;
  body: string;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
          <span className="text-xs font-medium tracking-widest text-muted-foreground">
            {step}
          </span>
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

function PriceCard({
  name,
  price,
  suffix,
  tagline,
  features,
  highlighted,
}: {
  name: string;
  price: string;
  suffix?: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <Card
      className={
        highlighted
          ? "relative border-primary/50 ring-1 ring-primary/40 shadow-lg"
          : ""
      }
    >
      {highlighted ? (
        <Badge className="absolute -top-3 left-6">Most popular</Badge>
      ) : null}
      <CardHeader>
        <CardTitle className="text-base font-medium text-muted-foreground">
          {name}
        </CardTitle>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="font-display text-4xl font-semibold tracking-tight">
            {price}
          </span>
          {suffix ? (
            <span className="text-sm text-muted-foreground">{suffix}</span>
          ) : null}
        </div>
        <p className="text-sm text-muted-foreground">{tagline}</p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 text-emerald-500" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <Link
          href="#waitlist"
          className={cn(
            buttonVariants({
              variant: highlighted ? "primary" : "outline",
            }),
            "mt-6 w-full",
          )}
        >
          Join waitlist
        </Link>
      </CardContent>
    </Card>
  );
}
