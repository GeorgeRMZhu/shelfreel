# Architecture Decision Records (ADRs)

This document tracks significant product and technical decisions for ShelfReel.
Each entry records context, the decision made, and consequences so future-us
understands *why* — not just *what*.

Format: lightweight ADR, newest at the bottom. Status values: `proposed`,
`accepted`, `superseded`, `deprecated`.

---

## ADR-001 — Overseas-first launch, Chinese platforms out of scope

- **Status:** accepted
- **Date:** 2026-04-20

### Context
The short-video creation tool market is saturated domestically in China.
ByteDance's Pippit, TopView, and the built-in tools inside 千牛 / 抖店 / 剪映
already serve sellers on Taobao / Douyin / 小红书 extensively. The Chinese
market is also operationally expensive for a solo founder: ICP备案,
生成式AI算法备案, 实名认证, local payment rails (微信支付 / 支付宝), CN-region
hosting, and a very crowded marketing landscape.

Internationally, the AI video creation space for multi-platform e-commerce
sellers is meaningfully less mature. Closest competitors (Creatify,
AdCreative.ai, HeyGen, Arcads) are each specialized differently; none owns
the "multi-platform, catalog-first" workflow for Shopify + TikTok Shop +
Amazon + Meta sellers.

### Decision
Launch **exclusively outside mainland China** in v1 and v2. Primary markets:
US, UK, EU, AUS. Explicit exclusion of Douyin, Taobao, 小红书, Weibo,
WeChat-native distribution.

### Consequences
- **Positive:**
  - Single compliance regime (GDPR + CCPA + platform policies) vs. navigating CN regulatory filings
  - AWS + Vercel + Stripe + English-first SaaS vendors without regional duplication
  - Marketing via Product Hunt, Shopify App Store, TikTok Shop App Store, SEO
  - Faster time-to-launch for a solo founder
- **Negative:**
  - Cedes the largest short-video market entirely
  - Some best-in-class AI video APIs (Kling, MiniMax) require international-tier access and may be costlier
  - Cross-border e-commerce compliance (FTC + TikTok Shop restricted claims + Amazon restricted claims) is our new compliance moat and must be built correctly
- **Revisit when:** we hit $50k MRR internationally and can afford a dedicated CN launch track (new positioning, new infra, new team member)

---

## ADR-002 — Solo-founder serverless stack

- **Status:** accepted
- **Date:** 2026-04-20

### Context
The team is one person with no dedicated ops budget. Traditional architectures
(Kubernetes, self-hosted ML, dedicated DB clusters) are a poor fit: ops overhead
eats founder time that should go into product and distribution.

### Decision
Use an all-managed, pay-per-use stack:

| Layer | Choice |
|---|---|
| Hosting (frontend + API routes) | Vercel |
| DB + Auth | Supabase (Postgres + Auth) |
| Object storage (video/images) | Cloudflare R2 (zero egress) |
| Queue | Upstash QStash |
| Cache / rate limit | Upstash Redis |
| Video render workers | Remotion Lambda on AWS |
| LLM | OpenAI GPT-4.1 (primary), Claude Sonnet (fallback) |
| ASR | Deepgram Nova-3 |
| TTS | ElevenLabs Turbo |
| Visual moderation | Hive |
| Text moderation | OpenAI Moderation endpoint |
| Background removal | remove.bg |
| Music | Mubert API |
| Payments | Stripe (Subscriptions + Tax) |
| Email | Resend |
| Observability | Sentry + PostHog + Vercel Analytics |

All AI providers wrapped behind a provider-interface so they are swappable.
No self-hosted ML. No Kubernetes. No dedicated servers. Single Next.js app
(no monorepo tooling).

### Consequences
- **Positive:**
  - Near-zero ops. Founder time goes to product and marketing.
  - Costs scale with usage; pre-revenue burn stays <$300/mo.
  - Every layer has a generous free tier for Phase 0 / Phase 1.
- **Negative:**
  - Vendor concentration risk (Vercel, Supabase, OpenAI each a single point of failure). Mitigated by the swappable provider interface for AI and by occasional data exports from Supabase.
  - Per-unit compute more expensive than self-hosted at scale. Revisit once a single vendor exceeds $2k/mo.
  - Remotion Lambda cold starts can add latency. Acceptable for batch renders; pre-warm in hot paths.
- **Revisit when:** monthly infra exceeds $5k or P95 latency SLOs are at risk.

---

## ADR-003 — Launch all four platforms simultaneously

- **Status:** accepted
- **Date:** 2026-04-20

### Context
Considered narrowing the v1.0 wedge to "TikTok Shop first" for sharper
positioning, then broadening. The founder chose to ship all four platforms
simultaneously at launch.

### Decision
v1.0 ships with **TikTok / TikTok Shop, Shopify product video, Meta Reels
(IG/FB), and YouTube Shorts** on day one. Default onboarding selects all four.
Marketing message leads with *"One product. Every channel. 90 seconds."*

Amazon and Etsy are deferred to v1.1 (not v1.0) to bound initial scope.

### Consequences
- **Positive:**
  - Our hero differentiator (multi-platform native output) is provable on day one
  - The success metric "% paid users exporting to ≥ 2 platforms in first month ≥ 60%" is measurable from launch
  - Single landing page with a single, strong hero asset (one product → four phone mockups) is enough
- **Negative:**
  - Higher engineering cost before any revenue: four render configurations × four templates = 16 matrix cells to validate
  - Marketing without a niche wedge is harder — mitigated by leading every piece of content with a side-by-side platform comparison, not abstract "we do it all" claims
  - If the hero asset doesn't land, we have no fallback positioning
- **Revisit when:** if after 4 weeks of paid traffic, CTR on the landing page is below 2%, we A/B a "TikTok Shop-first" hero variant

---

## ADR-004 — Prototype in the same repo as production code

- **Status:** accepted
- **Date:** 2026-04-20

### Context
We need a credible clickable prototype for Phase 0 validation (waitlist,
seller interviews, concierge MVP). Figma would require a second rebuild once
validated. The alternative is to build the prototype in the *same* Next.js
repo with mocked data and feature flags.

### Decision
Build the prototype as a Next.js + Tailwind + shadcn/ui app with:

- A `lib/mock/` directory containing fake implementations (fake timers, hard-coded example videos, stub data)
- A `lib/api/` directory containing the real implementations (populated incrementally in Phase 1)
- A single `FEATURE_MODE` env var plus per-feature flags in `lib/feature-flags.ts` that decide which implementation is used at runtime

### Consequences
- **Positive:**
  - Zero UI rewrite between prototype and production
  - Prototype is shareable via a public Vercel URL (better than Figma for user testing)
  - Phase 1 work is unblocked: as each real service is built, flip the flag
- **Negative:**
  - Slightly more upfront ceremony than a Figma mock
  - Risk of mock and live code paths drifting; mitigated by typing both against the same interfaces
- **Revisit:** once all mock modules are replaced with live implementations, `lib/mock/` is deleted and `FEATURE_MODE` is removed.

---

## Template for future ADRs

```
## ADR-NNN — Short title

- **Status:** proposed | accepted | superseded | deprecated
- **Date:** YYYY-MM-DD

### Context
Why are we deciding? What is forcing a choice?

### Decision
The decision in one or two crisp sentences.

### Consequences
- Positive:
- Negative:
- Revisit when:
```
