# Product Requirements Document — ShelfReel

**Version:** 0.3 (Phase 0 in flight)
**Market:** International (non-CN) — English first
**Owner:** Solo founder
**Last updated:** 2026-04-20
**Status:** Contract for Phase 0 (validation) and Phase 1 (MVP). Re-review after concierge MVP results.

**Implementation progress (2026-04-20):**

- ✅ Landing page shipped (`src/app/page.tsx`) — hero, how-it-works, differentiators, platform strip, templates, pricing, waitlist form.
- ✅ Clickable prototype shipped (`src/app/prototype/`) — 5-step flow: product → template → platforms → generate → results, all against mock data.
- ⏳ Pending Phase 0 gates: public deployment, real waitlist persistence, ≥ 200 waitlist signups, ≥ 5 paid concierge clients. See `NEXT_STEPS.md`.

---

## 1. Vision

ShelfReel is the fastest way for small-to-mid DTC and marketplace sellers to turn a
product into platform-native short video for every channel they sell on. Upload
product images or a rough clip once — receive ready-to-post variants for
TikTok Shop, Shopify, Meta Reels (IG/FB), and YouTube Shorts at launch, with
captions, voiceover, music, and claims checks included.

**Hero message:** *One product. Every channel. 90 seconds.*

---

## 2. Target Users

### Primary — "Jordan, the multi-channel DTC operator"

- US / UK / EU / AUS, 25–45
- Shopify store + TikTok Shop + Amazon (or any two of three)
- 5–80 SKUs, $10k–$200k MRR
- Solo or ≤3-person team; no videographer
- Current workflow: CapCut + Canva + stock music, ~2h per product per platform
- Willing to pay $19–$49/mo for tools with clear ROI

### Secondary — "Priya, the TikTok Shop-first creator-seller"

- UK / US, 22–35, 10k–500k followers
- Needs weekly UGC-style videos for her own SKUs
- Pays for speed and variety, not for perfection

### Non-goals

- Consumer / hobby video editing (CapCut owns this)
- Enterprise brand studios with agencies
- Long-form (>90s) content
- Chinese mainland platforms (Douyin / Taobao / 小红书) — explicitly out of scope through v2

---

## 3. Problem & Differentiation

### Problem

A multi-platform seller spends hours reformatting a single product's video for
each channel's rules, wrangles copyright/music, and often posts claims that
violate platform policy. Existing AI tools are either single-platform, generic
editors, or prompt-driven generators with no e-commerce workflow.

### Differentiators (v1 focus)

1. **Platform-native multi-output** — *the* hero differentiator. One job produces
  independently rendered videos tuned to each platform's aspect ratio, length,
   pacing, first-frame rule, and safe zones. Not re-cropped from a single master.
2. **Conversion-pattern templates** — every template is labeled with a benchmark
  CTR/CVR index based on public e-commerce creative research, not just "looks good".
3. **Speed-to-first-post** — target: product photos + 3 bullets → 4 platform-ready
  MP4s in under 90 seconds.
4. **Claim safety** — automated check against TikTok Shop restricted claims,
  Amazon restricted claims, and FTC substantiation red flags, with suggested
   rewrites. Framed as safety, not legal advice.

### Why this beats platform-native creator tools

Platform-native tools (TikTok Symphony, Shopify video maker) are single-platform
by design. A seller on 3+ platforms has to master 3+ tools. ShelfReel is the only
tool that treats the seller's whole sales surface as the unit of work.

### Why this beats HeyGen / Creatify / Arcads

They sell "generate an ad". We sell **"keep every SKU's video library up to date
across every channel."** Different buying motion, different retention curve.

---

## 4. Scope

### In scope — v1.0 MVP (Phase 1)

- Web app only (Next.js, responsive, mobile-web friendly)
- English UI only
- Image + text → video generation
- Raw video upload → auto-edited short form
- **Platforms (all 4 at launch):** TikTok / TikTok Shop, Shopify product video,
Meta Reels (IG/FB), YouTube Shorts
- 4 templates × 4 platforms = 16 platform-specific render configurations
- Auto-captions (EN), 2 TTS voices (EN-US male/female)
- Stock music library (~80 royalty-free tracks via Mubert or Artlist API)
- Claim checker (TikTok Shop + Amazon + FTC basics)
- Free tier + Pro ($19/mo) + Business ($49/mo)
- Stripe billing (single provider)
- Project history, single-user accounts
- AI-generated content label burned into free-tier output

### Out of scope v1.0 → planned v1.1

- Amazon + Etsy platform adapters (add to 6 platforms total)
- 4 additional templates (total 8)
- Batch CSV / Shopify API / TikTok Shop API catalog sync
- AI avatar UGC (HeyGen-style presenter)
- Additional languages (ES, PT, JA)
- Team workspaces
- TikTok Content Posting API direct upload

### Out of scope v2+

- Mobile apps (iOS / Android native)
- Ad-account performance loop (Meta / TikTok Ads API → auto-iterate on winners)
- Brand voice cloning
- Chinese mainland platforms

---

## 5. Primary User Journeys

### J1 — Image-to-Video (hero flow)

1. Signup (Google OAuth or email magic link via Supabase Auth)
2. Onboarding: confirm platforms (default: all 4 selected); optional brand kit
  (logo, 2 colors)
3. "New Video" → upload 3–8 images, paste title + 3 bullets (v1.1: paste Shopify URL)
4. LLM drafts script per platform; inline edit
5. Pick 1 template; target platforms multi-check (default: all onboarding-selected)
6. Generate → progress UI with sub-stage status
7. Output: 1 variant per platform (Pro: 2 variants)
8. Claim checker panel shows 0–N flagged phrases with 1-click rewrite
9. Preview, accept rewrites, re-render (cached; fast)
10. Export MP4 (Free = 720p + watermark; Pro = 1080p, no watermark) + LLM-drafted
  caption & hashtags per platform

**Performance target:** click "Generate" → first playable preview ≤ 90s (P50),
≤ 3 min (P95).

### J2 — Video-to-Edited (secondary)

Upload 60–300s raw video → ASR + scene detection + auto-cut to target length →
apply template overlay (color, fonts, captions, music) → per-platform variants
→ same claim/export steps as J1.

### J3 — Free Claim Check (growth hook, no login)

Paste product copy → get a restricted-claims / FTC risk report → CTA to signup.
Acts as SEO + social-proof bait.

---

## 6. Feature Specifications

### 6.1 Auth & Accounts

- Supabase Auth: Google OAuth + email magic link (v1.0)
- Apple Sign-In, GitHub: v1.1+
- Workspace = single user (v1.0)
- Settings: brand kit (logo PNG ≤2MB, primary/secondary hex, optional default tone)

### 6.2 Inputs


| Input          | Constraint                                        | Processing                                            |
| -------------- | ------------------------------------------------- | ----------------------------------------------------- |
| Product images | 1–10, JPG/PNG/WEBP ≤10MB each                     | Optional 1-click background removal (remove.bg API)   |
| Raw video      | MP4/MOV ≤200MB, ≤5 min, ≤1080p                    | Whisper-equivalent ASR + PySceneDetect + silence trim |
| Product text   | Title ≤100 chars, up to 5 bullets ≤200 chars each | GPT-4.1 script expansion per platform                 |


### 6.3 AI Orchestration Pipeline

Stages, each a durable, idempotent job:

1. **Ingest** — upload to Cloudflare R2 via presigned URL, MIME sniff, virus scan
2. **Extract** — ASR via Deepgram Nova-3 (for video input), OCR via OpenAI Vision
  (optional for images)
3. **Compose** — GPT-4.1 → per-platform `Script` JSON (hook, body, CTA, captions,
  hashtags)
4. **Moderate (pre-render)** — Hive visual moderation + OpenAI text moderation +
  custom claim checker
5. **Render** — Remotion template + FFmpeg → one MP4 per platform spec; executed
  on Remotion Lambda (serverless, pay-per-render)
6. **Moderate (post-render)** — sampled-frame re-check + final caption re-check
7. **Deliver** — signed URL (7-day expiry free, 180 days Pro), thumbnail, duration

Failure in any stage surfaces as user-visible `stage: failed` with retry option
and credit refund on non-user errors.

### 6.4 Templates (v1.0 = 4)

Each is a typed Remotion component:

```ts
type TemplateProps = {
  platform: "tiktok" | "shopify" | "meta" | "youtube-shorts";
  brandKit: BrandKit;
  script: ScriptSection[];
  assets: Asset[];
  voice: VoiceConfig;
  music: MusicTrack;
  captions: CaptionConfig;
};
```

Shipped patterns:

- `problem-solution-v1`
- `unboxing-reveal-v1`
- `before-after-v1`
- `ugc-testimonial-v1`

Each carries benchmark metadata (`ctrIndex`, `cvrIndex`, `sampleSize`, `source`)
surfaced in UI, sourced from public creative research (citations in-app).

### 6.5 Platform Render Specs


| Platform              | Aspect      | Max length v1.0 | First-frame rule                    | Bitrate   | Subtitle burn |
| --------------------- | ----------- | --------------- | ----------------------------------- | --------- | ------------- |
| TikTok / TikTok Shop  | 9:16        | 60s             | Hook ≤1.5s, product or face visible | 6–8 Mbps  | Always        |
| Shopify product video | 1:1 or 16:9 | 30s             | Product visible, clean, brand-safe  | 5–7 Mbps  | Optional      |
| Meta Reels (IG/FB)    | 9:16        | 60s             | Hook ≤2s                            | 6–8 Mbps  | Always        |
| YouTube Shorts        | 9:16        | 60s             | Hook ≤2s, logo safe zones respected | 6–10 Mbps | Always        |


Each template MUST emit N independent render passes; re-cropping a single render
is forbidden at the architecture level.

### 6.6 Claim Safety Engine

- **Rule sources v1.0:**
  - TikTok Shop US Restricted Products & Creative policy (curated ~200 patterns)
  - Amazon restricted-claims shortlist (~150 patterns)
  - FTC Endorsement Guides + substantiation red-flag phrases (~80 patterns)
  - Generic superlative & health-claim patterns (regex + LLM pass)
- **Input:** any script section or caption line
- **Output:** `{ span, severity: "block" | "warn", rationale, rewrite_suggestions[] }`
- **UX:** inline highlights; "Apply all" button; audit log stored per project
- **Disclaimer:** ToS states best-effort, not legal advice

### 6.7 Safety Moderation (abuse, not compliance)

Separate from §6.6. Covers NSFW / violence / minors / copyright.

- Hive Moderation API (visual): NSFW, violence, minors, hate, copyright
- OpenAI Moderation API (text): hate, self-harm, sexual
- Verdicts: `pass` / `warn` / `block`
- `block` halts render, shows user-friendly explanation, offers appeal-by-email

### 6.8 Pricing & Billing


| Tier     | Price  | Videos/mo | Quality                   | Watermark | Max length | Variants per job |
| -------- | ------ | --------- | ------------------------- | --------- | ---------- | ---------------- |
| Free     | $0     | 3         | 720p                      | Yes       | ≤15s       | 1                |
| Pro      | $19/mo | 50        | 1080p                     | No        | ≤60s       | 2                |
| Business | $49/mo | 200       | 1080p, batch early-access | No        | ≤90s       | 2                |


- Stripe Subscriptions (monthly + annual −20%)
- AI image→video generation billed as separate credits (added v1.1)
- Stripe Tax for EU VAT; no native CN payment rails

### 6.9 Sharing & Export

- Download MP4 (platform-correct codec + bitrate)
- Copy caption + hashtags (LLM generated, per platform)
- Direct-post via TikTok Content Posting API (v1.1)
- No direct-post for Shopify / Meta / YouTube at v1.0 (download-and-upload)

---

## 7. Non-Functional Requirements

- **Performance:** P50 time-to-first-preview ≤ 90s; P95 ≤ 3 min
- **Uptime:** 99.5% monthly target
- **Unit cost ceiling:** Free ≤ $0.15 per render; Pro ≤ $0.45 per render (COGS)
- **Data retention:** 30d Free, 180d Pro, 365d Business; user-initiated delete honored ≤ 30d
- **Privacy:** GDPR + CCPA compliant data handling
- **Localization:** English only v1.0; `next-intl` scaffolded from day 1
- **No-retain AI:** providers called with no-retain / no-training flags where supported

---

## 8. Tech Architecture (solo-founder serverless stack)

- **Frontend + API routes:** Next.js 15 App Router on **Vercel**
- **DB + Auth + small storage:** **Supabase** (Postgres + Auth; Storage for small assets only)
- **Object storage (video + images):** **Cloudflare R2** (zero egress pricing — critical)
- **Queue:** **Upstash QStash** (serverless; built-in retries + DLQ)
- **Render workers:** **Remotion Lambda** on AWS (pay-per-render; ~$0.05/min rendered)
- **Cache + rate limit:** **Upstash Redis**
- **AI providers (wrapped via provider-interface, swappable):**
  - LLM: OpenAI GPT-4.1 (primary), Claude Sonnet (fallback)
  - ASR: Deepgram Nova-3
  - TTS: ElevenLabs Turbo (English)
  - Image→video (v1.1): Kling International + Runway
  - Visual moderation: Hive
  - Text moderation: OpenAI Moderation endpoint
  - Background removal: remove.bg
  - Music: Mubert API (starter), Artlist later
- **Payments:** Stripe (Subscriptions + Tax)
- **Email:** Resend
- **Observability:** Sentry (free tier), PostHog (free tier), Vercel Analytics
- **Explicit non-choices:** No self-hosted ML. No dedicated servers. No Kubernetes.
No monorepo tooling (single Next.js app is enough).
- **Mock-vs-live feature-flag pattern** (see ADR-004): every AI-orchestration module
ships with a `lib/mock/` implementation for the prototype and a `lib/api/` facade
that switches to the real `lib/live/` implementation per-feature via
`FEATURE_MODE` + `src/lib/feature-flags.ts`. This lets the prototype run entirely
without vendor keys and lets Phase 1 replace modules one at a time.
- **Frontend conventions:** all internal navigation uses `next/link` rendered as
an anchor. Button styling is applied via the exported `buttonVariants()` from
`src/components/ui/button.tsx`, never by nesting a `<button>` inside a `<Link>`
(invalid HTML, breaks navigation on Chromium).

---

## 9. Data Model (v0)

```
users(id, email, auth_id, plan, credits_balance, created_at)
brand_kits(id, user_id, logo_url, primary_color, secondary_color, tone)
projects(id, user_id, name, source_kind, status, created_at)
assets(id, project_id, kind, r2_key, meta_json)
script_drafts(id, project_id, platform, sections_json, version)
jobs(id, project_id, stage, status, vendor, cost_cents, started_at, ended_at, error)
render_outputs(id, project_id, platform, template_id, r2_key, duration_s, size_bytes)
claim_reports(id, project_id, scope, findings_json, rules_version)
moderation_verdicts(id, target_id, target_kind, vendor, verdict, raw_json)
audit_logs(id, actor_id, action, target, payload_json, created_at)
subscriptions(id, user_id, plan, status, stripe_customer_id, stripe_sub_id, renews_at)
```

All timestamps are `timestamptz`. All IDs are UUID v7.

---

## 10. Compliance, Legal, Safety

- AI-content label burned into all Free-tier output; default-on for Paid (togglable)
- Privacy policy + ToS via Termly template, customized
- GDPR: Supabase + R2 regions set to EU + US; data export + deletion endpoints
- CCPA: disclose + opt-out link in footer
- DMCA takedown flow (email + 48h SLA)
- 18+ gate for health / beauty claim flows
- No user data used to train external models; no-retain flags on every vendor
- Audit logs retained 2 years

---

## 11. Success Metrics

### 11.0 Phase 0 validation gate (decision point before Phase 1 build)

Measured continuously during Phase 0; evaluated at end of Week 3. Hit ≥ 3 of 5 to
proceed to Phase 1. Hit ≤ 2 → reposition, narrow, or kill. No Phase 1 engineering
until this gate clears.


| Metric                                        | Target           | Instrumented by                                            |
| --------------------------------------------- | ---------------- | ---------------------------------------------------------- |
| Waitlist signups                              | ≥ 200            | Real waitlist backend (Supabase `waitlist` table or Tally) |
| Landing → waitlist conversion                 | ≥ 3%             | PostHog funnel                                             |
| Prototype completion rate (Step 1 → Step 5)   | ≥ 25% of entries | PostHog funnel                                             |
| Paid concierge clients                        | ≥ 5 at ≥ $25/mo  | Stripe Payment Links + bank                                |
| Customer interviews completed (≥ 20 min each) | ≥ 10             | Personal tracker                                           |


### 11.1 Post-launch metrics (first 90 days after public launch)


| Metric                                                 | Target |
| ------------------------------------------------------ | ------ |
| Activation (signup → first successful export)          | ≥ 35%  |
| Free → Paid conversion                                 | ≥ 4%   |
| Month-2 retention of paid users                        | ≥ 55%  |
| % paid users exporting to ≥ 2 platforms in first month | ≥ 60%  |
| NPS (paid users)                                       | ≥ 30   |
| Median videos per paid user per month                  | ≥ 10   |
| Gross margin on Pro after COGS + Stripe                | ≥ 60%  |


The 60% multi-platform metric is the north star for validating the platform-
native positioning: if paid users only use one platform, we lose differentiation.

---

## 12. Milestones (solo-founder timeline)


| Phase                       | Duration | Exit criteria                                                                           | Status                                                      |
| --------------------------- | -------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **P0 Validation**           | 3 wk     | Landing page live; clickable prototype live; ≥ 200 waitlist; ≥ 5 concierge clients paid | Landing + prototype ✅ (2026-04-20). Waitlist + concierge ⏳. |
| **P1 M0 Skeleton**          | 2 wk     | Auth, upload, 1 template rendered end-to-end for TikTok                                 | —                                                           |
| **P1 M1 Core**              | 4 wk     | 4 templates × 4 platforms; image→video; claim checker; Free + Pro tiers in Stripe       | —                                                           |
| **P1 M2 Hardening**         | 2 wk     | Moderation, error handling, observability, billing edge cases                           | —                                                           |
| **P2 Closed beta**          | 3 wk     | 30 invited sellers; iterate on top 10 complaints                                        | —                                                           |
| **P3 Public launch**        | —        | Product Hunt + Shopify App Store + TikTok Shop App listing; launch announcement         | —                                                           |
| **v1.1** (parallel from M2) | 6 wk     | Amazon & Etsy adapters, 4 more templates, TikTok direct-post, credits for AI video gen  | —                                                           |


Expected total from "today" to public launch: **~16 weeks**.

---

## 13. Budget (solo founder, pre-revenue)


| Phase                             | Duration | Monthly infra                         | One-time | Running total |
| --------------------------------- | -------- | ------------------------------------- | -------- | ------------- |
| P0 Validation                     | 3–4 wk   | ~$30                                  | $80      | ~$150         |
| P1 MVP build                      | 8 wk     | ~$75                                  | $200     | ~$800         |
| P2 Soft launch                    | 4 wk     | ~$150                                 | —        | ~$1,400       |
| P3 Public launch + first 3 months | 12 wk    | ~$250 infra + up to $500/mo marketing | $250     | ~$3,500–5,000 |


**Total to public launch:** ~$3,500–5,000 over ~6 months, plus founder time.

---

## 14. Open Questions

1. Should claim checker include a paid-only "legal-grade" verdict via human review queue? (revenue lever)
2. Credits pricing for future image→video: per-second or per-clip?
3. Build a Shopify App Store listing (requires partner program + review) at launch or v1.1?
4. First paid integration for music: Mubert (cheap, AI-generated) vs Artlist (expensive, human-crafted)?

---

## 15. Appendix — References & Rule Sources

- Public creative benchmark research (Motion, Foreplay, Varos, Triple Whale reports)
- TikTok Shop Seller Policy (latest)
- TikTok Community Guidelines
- Amazon Restricted Products list (latest)
- Amazon Advertising Policies
- Meta Advertising Standards
- YouTube Shorts content policies
- FTC Endorsement Guides (Nov 2023 revision)
- Remotion documentation
- Supabase Row Level Security patterns

