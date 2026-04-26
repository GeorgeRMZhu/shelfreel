# ShelfReel — What to do next

**As of:** 2026-04-20
**You just finished:** Phase 0 artifacts (landing page + clickable prototype in `src/app/`).
**You are here:** Phase 0 Validation, Week 1 of 3.
**Goal for the next 3 weeks:** prove real demand before writing real backend code.

The rule: **do not start Phase 1 build until the validation gates below are hit.**
Writing the backend before proving demand is the #1 failure mode for solo-founder SaaS.

---

## Track A — Ship it publicly (this week, ~half a day of real work)

**Track A is all set on Apr.21**

These are blocking: you can't validate anything the world can't see. Items marked
**[delegate]** can be handed to me in a new chat with one sentence.

- Clean up local dev servers (three stale `next start` processes on ports 3000 / 3010 / 3020 from my debugging). Run `lsof -i :3000 -i :3010 -i :3020` and `kill` them, or just reboot.
- Buy a domain. Candidates: `shelfreel.com`, `shelfreel.app`, `shelfreel.io`. Namecheap / Cloudflare Registrar. Budget $12–20/year.
  - **Done.  Registered in Namecheap for 11.98/yr.**
- Create a GitHub repo (private is fine for now) and push the current code.
  - `gh repo create shelfreel --private --source . --push` or via the web UI.
  - **Done.  Repo created.  GeorgeRMZhu/Shelfreel.**
- Connect the repo to Vercel. Import the project → Vercel auto-detects Next.js. No env vars needed yet (`FEATURE_MODE` defaults to `mock`).
- Point the domain at Vercel (Vercel DNS or Cloudflare CNAME `@ → cname.vercel-dns.com`). Enable HTTPS (automatic).
  - **Done.  Both [Shelfreel.com](http://Shelfreel.com) & [www.shelfreel.com](http://www.shelfreel.com) has asigned to Vercel.**
- Add the real domain to `NEXT_PUBLIC_SITE_URL` in Vercel env, and to `generateMetadata()` in `src/app/layout.tsx` for canonical + OG URLs. **[delegate]**
- Generate a 1200×630 OG image (social share card) and wire it into metadata. **[delegate]**
- Verify the public URL: hero loads, **Try the live demo** and **Back to site** both navigate, waitlist form submits (even to the mock), all 4 preview cards are the same size.
  - **Done.  Upper job is done by AI Agent.  Website works**

**Exit check:** you can text a friend `https://shelfreel.com`, they tap through landing → prototype → back → waitlist on their phone, and nothing looks broken.

---

## Track B — Make the waitlist real (this week, ~2 hours)

**Track B is all set on Apr.22**

The current waitlist writes to an in-memory array on the server. On Vercel's
serverless runtime that means **every signup is lost on the next cold start**.
This is the highest-leverage thing to fix.

Two options, pick one:

1. **Tally or Typeform embed (fastest, zero code on your side).** Replace the form with a Tally embed. You get an email every time someone signs up, plus a CSV export. Cost: free up to 100/mo, $29/mo after. **Recommended for Week 1.**
2. **Supabase free tier (aligned with Phase 1 stack).** Create a Supabase project, add a `waitlist` table (`id`, `email`, `vertical`, `platforms[]`, `created_at`), write a real implementation in `src/lib/live/waitlist.ts`, flip `waitlist` to `live` in `src/lib/feature-flags.ts`. Cost: $0. **[delegate — I can do this in ~30 min once you've created the Supabase project and given me the URL + anon key.]**

**Done.  I have chosen option 2.**

Either way, also wire up **Resend** (or Vercel's Email) to send yourself a notification on every signup, and send the signer a plain "thanks, you're #N on the list" confirmation.

- Picked option 1 or option 2 (circle one): 1 / 2
- Real signups land somewhere you can see them
- You get an email when someone signs up
- Signer gets a confirmation email

**Details of Resend + env**

### **What you do (Resend + env)**

1. **Sign up** at [https://resend.com](https://resend.com/) and create an **API key**.
2. **Production:** In Resend, **verify your domain** (e.g. `shelfreel.com`) and create a sender like `waitlist@shelfreel.com` (or similar). Use that as `RESEND_FROM_EMAIL`, e.g.

`ShelfReel <waitlist@shelfreel.com>`
3. Add to `.env.local` and **Vercel → Environment Variables** (Production):


| **Variable**            | **Purpose**                        |
| ----------------------- | ---------------------------------- |
| `RESEND_API_KEY`        | Resend API key                     |
| `RESEND_FROM_EMAIL`     | Verified sender (see above)        |
| `WAITLIST_NOTIFY_EMAIL` | Your email for “new signup” alerts |


1. **Redeploy** on Vercel after changing env vars.

---

## Track C — Add analytics (this week, 30 minutes)

**Track C is all set on Apr.22**

You cannot iterate on what you can't see. Minimum viable measurement:

- **PostHog free tier** (10k events/mo, also gives you session replays — very useful for a prototype). Install their Next.js SDK into `src/app/layout.tsx`.
- Track these 6 events, nothing more to start:
  - `landing_view`
  - `hero_cta_click` (`early_access` | `live_demo`)
  - `prototype_step_enter` (step index 1–5)
  - `prototype_step_complete` (step index 1–5)
  - `waitlist_submit` (ok / fail)
  - `pricing_cta_click` (`free` | `pro` | `business`)
- Build one PostHog funnel: `landing_view → hero_cta_click → prototype_step_enter → prototype_step_complete(5) → waitlist_submit`. This is your north-star Phase 0 dashboard.
- Add Sentry's free tier for client-side errors.

**[delegate]** — all of this is ~1 hour of boilerplate I can write, just hand me the PostHog + Sentry project keys.

**Detailed Process on PostHog and Sentry**

### **PostHog**

1. Open [https://posthog.com](https://posthog.com/) → sign up / log in.
2. Create an **organization** and **project** (often one default project is enough).
3. In the app, open **Project settings** (gear / settings) or use the **Project API key** / **Web snippet** onboarding.
4. You need:
  - **Project API key** (a long string) → this is what we put in something like `NEXT_PUBLIC_POSTHOG_KEY`.
  - **API host** (e.g. `https://us.i.posthog.com` or `https://eu.i.posthog.com`) → `NEXT_PUBLIC_POSTHOG_HOST`.

Exact menu names can move slightly; search settings for **“Project API key”** or **“Snippet”**.

**Docs:** [https://posthog.com/docs/getting-started/install](https://posthog.com/docs/getting-started/install)

---

### **Sentry**

1. Open [https://sentry.io](https://sentry.io/) → sign up / log in.
2. **Create project** → choose **Next.js** (or React if Next isn’t listed).
3. After creation, Sentry shows a **DSN** (Data Source Name), a URL-like string.
4. That DSN is the **client/server key** for your app (it’s not as secret as a password, but don’t post it publicly). It usually goes in `SENTRY_DSN` and/or `NEXT_PUBLIC_SENTRY_DSN` depending on how we wire the SDK.

You can always find it again under: **Settings → Projects → [your project] → Client Keys (DSN)**.

**Docs:** [https://docs.sentry.io/platforms/javascript/guides/nextjs/](https://docs.sentry.io/platforms/javascript/guides/nextjs/)

---

### **What to send the agent (when you delegate)**

- PostHog: **project API key** + **host** (US vs EU).
- Sentry: **DSN** (and if the wizard gives separate browser/server keys, both).

**Do not** paste those into public chats if you care about abuse; put them in **Vercel env** and `.env.local` only, or share via a private channel you trust.

If you want, next step is: you create both projects, add the keys to Vercel + `.env.local`, then say “implement Track C” and I’ll add the SDK + the six events from `NEXT_STEPS.md`.

---

## Track D — Distribution (weeks 1–3, this is the real work)

You have a beautiful landing page. Nobody cares. Nobody is going to see it
unless you put it in front of them. Budget **70% of your next 3 weeks on this
track, not on product.**

### Week 1 — Seed the channels

- **Twitter / X.** Post the hero screenshot + a 60-sec Loom of the prototype flow. Thread: the "why", the 4 platforms, the 90-second claim, CTA to waitlist. Build in public from here on.
- **Indie Hackers.** Long-form post: problem, your background, what you built, what you're looking for (feedback + waitlist).
- **LinkedIn.** Personal post to your network, especially anyone doing ecom, DTC, agency work, or Shopify partner stuff.
- **Product Hunt "Coming Soon" page.** Register `shelfreel` as an upcoming launch — gets you a subscriber list and better launch-day traction in week 4+.

### Week 2 — Direct outreach (this is where most waitlist signups will actually come from)

- **Reddit** (read each subreddit's rules carefully; "show off" posts get deleted):
  - `r/shopify`, `r/ecommerce`, `r/FulfillmentByAmazon`, `r/entrepreneur`, `r/SideProject`, `r/TikTokCreators`
  - Frame: "I built X to solve Y, would love feedback." Not "Check out my product."
- **Cold-DM 30 DTC founders on Twitter/X.** Pick people who post publicly about TikTok Shop + Shopify + Amazon. Personalized DMs: "I saw your post about [specific thing]. I'm building a tool that does [one sentence]. Could I show you a 2-min demo in exchange for 10 minutes of feedback?" Aim for 5 demos from 30 DMs.
- **Relevant Facebook / Slack / Discord communities** for Shopify / TikTok Shop / ecom. Post only where you've participated; otherwise you're spam.

### Week 3 — Harvest and iterate

- **Customer interviews.** From the 5 demos above, ask the three questions that matter:
  1. "Walk me through the last time you made a product video. How long did it take?"
  2. "What part was most annoying?"
  3. "If this existed and worked, what would you pay per month? Why that number?"
- Adjust the landing page hero, pricing, and template selection **based on the interviews**, not your gut. Commit any change with the interview quote in the commit message so you remember why.

---

## Track E — Concierge MVP (weeks 2–3, validates willingness-to-pay)

The clickable prototype validates *interest*. Five people paying you to do it
manually validates **they'll actually open their wallet**. This is the PRD's
P0 exit criterion: **≥ 5 concierge clients paid.**

- Offer: "For the next 2 weeks, I'll personally produce 4 platform-native videos per month for up to 5 of your products. $49/mo, cancel anytime." (Pick the Pro tier price — the point is to test *that* number, not a discount.)
- Delivery workflow (manual, you do it with CapCut + Canva + a claim-check spreadsheet):
  1. Client sends product images + bullets via a Google Form.
  2. You write the script per platform (~15 min each).
  3. You edit 4 videos in CapCut (~45 min each — budget 3h per client per cycle).
  4. You run the script through a manual claim check against the [TikTok Shop prohibited content](https://seller-us.tiktok.com/university/rule?knowledge_id=10001175) and FTC Endorsement Guides.
  5. You deliver via a shared Google Drive folder.
- **The real data you're collecting:** time per step, which step clients actually care about, what they re-edit themselves, what they ask for that's not on your roadmap. This is your v1.0 priority list.
- Invoice via Stripe Payment Links (no subscription infra yet). Free. 10 minutes to set up.

**Do not automate anything yet.** Every hour you spend on the real backend in
weeks 1–3 is an hour stolen from distribution and interviews.

---

## Decision gate (end of Week 3)

Write the numbers down here on **[YYYY-MM-DD]**:


| Metric                                     | Target | Actual |
| ------------------------------------------ | ------ | ------ |
| Waitlist signups                           | ≥ 200  | ___    |
| Landing → waitlist conversion              | ≥ 3%   | ___    |
| Prototype completion rate (enter → step 5) | ≥ 25%  | ___    |
| Paid concierge clients                     | ≥ 5    | ___    |
| Customer interviews completed              | ≥ 10   | ___    |


### If you hit ≥ 3 of 5 → proceed to Phase 1 (see Track F below).

### If you hit ≤ 2 of 5 → do NOT start Phase 1. Options:

- Reposition the landing page (new hero message, new target user) and run the Track D outreach again with the new messaging.
- Narrow from 4 platforms to 1 — take ADR-003's revisit trigger early. Test a "TikTok Shop-first" hero against the current one.
- Kill the idea. Not every validated-on-paper thing has real demand. A 3-week negative result is an enormous win vs a 6-month negative result.

---

## Track F — Phase 1 prep (only if the gate passed)

This is a pre-build checklist, not the build itself. Don't do any of this
until the decision gate clears.

### Accounts to open (budget ~2 hours total, most are 5-min signups)

- Stripe (business mode, Stripe Tax enabled for EU/UK VAT)
- Supabase (Pro tier when you need RLS + daily backups, free until then)
- Cloudflare (R2 + DNS)
- Upstash (QStash + Redis)
- Remotion Lambda on AWS (follow [Remotion's setup guide](https://www.remotion.dev/docs/lambda/setup))
- OpenAI (separate org for ShelfReel, set a spending cap of $100/mo to start)
- Anthropic (fallback LLM; low priority until primary is wired)
- Deepgram
- ElevenLabs
- Hive Moderation
- remove.bg
- Mubert
- Resend
- Sentry (if you skipped it in Track C)
- PostHog (if you skipped it in Track C)

### Legal & admin (weeks 6–8)

- Register a business entity. US: Wyoming LLC (~$100/year) or Delaware C-Corp if you plan to raise VC. UK/EU/AUS: equivalent. Budget ~$300 incl. registered agent.
- Open a business bank account (Mercury US / Wise EU / Revolut Business / etc.).
- Privacy policy + ToS via Termly or iubenda. ~$10/mo, customized for AI content, GDPR, CCPA. **Do not skip or copy from another site** — you have AI-generated content and PII, this is load-bearing.
- Data Processing Addendum (DPA) on file with each vendor that handles user content (OpenAI, Supabase, Deepgram, ElevenLabs, Hive, Cloudflare).

### Security hygiene (day 1 of Phase 1)

- 1Password (or equivalent) with **a vault dedicated to ShelfReel production credentials**. Never use the same vault as personal.
- 2FA on every single account above, using a TOTP app, not SMS.
- Rotate any keys that have ever been committed or pasted in chat. (I'll audit the repo if you ask me.)

### Build order (when you start)

I'd recommend this exact sequence once Phase 1 starts — each step gives you a
shippable milestone and a real artifact to show:

1. **Week 1 P1:** Real auth (Supabase), real waitlist→user migration, real project table.
2. **Week 2 P1:** Ingest path — R2 upload, Remotion Lambda rendering a single hard-coded template for a single platform (TikTok) from a static image. No AI yet.
3. **Week 3 P1:** LLM script generation for that one template, per-platform.
4. **Week 4 P1:** Expand from 1 template × 1 platform to 4 × 4. This is the "aha" moment.
5. **Week 5 P1:** Claim checker (rules-based pass first, LLM-augmented pass second).
6. **Week 6 P1:** Stripe billing, quotas, Free vs Pro gating.
7. **Week 7 P1:** Hardening — error paths, retries, observability, moderation end-to-end.
8. **Week 8 P1:** Closed beta with the concierge clients as first-5 users.

Each of those weeks is a clean task I can take end-to-end if you point me at it.

---

## How to work with me from here

When you come back, start the conversation with one of:

- **"Deploy to Vercel and hook up the real domain."** → Track A, ~20 min.
- **"Swap the mock waitlist for Supabase."** → Track B option 2, ~30 min once you hand me the Supabase keys.
- **"Wire up PostHog + Sentry with the 6 events above."** → Track C, ~45 min.
- **"Interview X said they want [feature]. Update the landing page."** → ~15 min per iteration.
- **"Start Phase 1, Week 1."** → only after the decision gate above.

One sentence per request. I'll keep the PRD and this file updated as things
move. The PRD is the contract; this file is the rolling plan.