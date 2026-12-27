# Ade Muhamad Ramdani — Portfolio (ademr.dev)

Recruiter-first portfolio for Ade Muhamad Ramdani, Software Engineer & IoT
Specialist. Indonesian primary (`/`), English at `/en/`. Audience: employers
and freelance clients. Contact is form-only — no public email, phone, or
WhatsApp anywhere on the site.

## Stack

- SvelteKit 3 + Svelte 5, fully prerendered with `@sveltejs/adapter-static`
  (readable with JavaScript off; the contact form is the only interactive part)
- Tailwind CSS 4 (CSS-first config in `src/routes/layout.css`)
- shadcn-svelte-style UI primitives, adopted selectively and hand-kept in
  `src/lib/components/ui/` (button/badge/card). No bits-ui dependency until a
  component actually needs it (KISS/YAGNI).
- Typed content modules — no CMS, no i18n library: `src/lib/content/id.ts`
  and `en.ts` share one `PortfolioContent` type, so locales cannot drift
  structurally.
- Vitest unit tests for the contact domain rules.
- Hosting target: Cloudflare Pages (free tier) on ademr.dev. Not deployed yet;
  preview first, DNS/nameserver switch is a separate approved step.

## Architecture

Clean-architecture-lite, sized for a static site:

- `src/lib/content/` — domain data (types + per-locale copy). Edit copy here.
- `src/lib/domain/` — pure rules (contact validation) + unit tests.
- `src/lib/components/` — presentational sections; `ui/` holds primitives.
- `src/routes/` — thin route shells (`/` = id, `/en/` = en), prerendered.
- `functions/api/contact.ts` — Cloudflare Pages Function for the form.

Every file is well under the ~500-line rule.

## Develop

```sh
npm install
npm run dev        # dev server
npm run format     # prettier --write
npm run lint       # prettier --check + eslint (must be clean)
npm run check      # svelte-check (must be 0 errors / 0 warnings)
npm test           # vitest unit tests
npm run build      # prerender to build/
npm run preview    # preview the production build
```

## Contact form

The form POSTs JSON to `/api/contact` (Pages Function). It validates
server-side and silently drops spam (honeypot + time trap: submissions
under 3s after the form mounts, or without a plausible elapsed time), and
rate-limits each IP to 5 submissions per 10 minutes (best-effort,
isolate-local memory). It then delivers through the `MAILER` service
binding to the private `portfolio-contact-mailer` Worker
(`workers/contact-mailer/`), which sends via Cloudflare Email Sending
from `contact@ademr.dev` to Ade's verified inbox with reply-to set to the
sender. This is $0 (Workers Free sends free to verified destination
addresses) and needs no API key or secret; the Worker's `send_email`
binding is locked to that one destination and the Worker has no public
route. `CONTACT_WEBHOOK_URL` remains an optional fallback. With neither
configured the endpoint returns 503 and the UI shows its error state
rather than faking success.
In local `vite preview` there is no Function runtime, so submission shows
the error state; use `wrangler pages dev` to test the endpoint locally.
Unit tests (`functions/api/contact.spec.ts`) exercise the Function with a
mock webhook — no network or secrets needed.

Turnstile is deliberately not wired up yet (KISS): honeypot + time trap +
rate limit first. If spam still gets through after launch, add Cloudflare
Turnstile (free tier): render the widget in `ContactForm.svelte`, send its
token, and verify it server-side in the Function before forwarding.

Privacy: the form states (ID + EN) that name/email/message are used only to
reply to the inquiry — not sold, no newsletter, not shared.

## Resume

`static/resume.pdf`/`resume.docx` (English, PDF linked from `/en/`) and
`static/resume-id.pdf`/`resume-id.docx` (Indonesian, PDF linked from `/`)
are one-page A4, ATS-friendly resumes (selectable text, single column,
standard headings) generated from single-source copy in
`scripts/generate-resume.py` (standard library only). Claims: 6+ years,
10+ projects, CTO leading a 10+ engineer team, Rust/freelance history,
named projects + Relora; no invented metrics, education omitted by Ade's
decision. Contact: ademr.dev@gmail.com, ademr.dev, GitHub, LinkedIn
(linkedin.com/in/ademrdev); no phone. XYZ-style bullets use scope proxies
(team/project counts) where outcome numbers are confidential/unknown. The original resume on the
old site could not be downloaded (boot-gated, no exposed link), so Ade
should diff these against his original and swap if he prefers it.

## Dependency policy

Dependencies are kept at the newest maintained versions (verified against
the npm registry on 2026-12-26). Two deliberate exceptions:

- `typescript` stays on 6.x: TypeScript 7.1.2 needs
  `@sveltejs/ts-content-mapper`, which currently has a peer-dependency
  conflict in this tree; svelte-check is clean on 6.0.3.
- `@types/node` stays on 24.x to match the Node 24 runtime used to build.

## Claims confirmation (2026-12-26)

Ade confirmed the old-site claims are accurate: 6+ years, 10+ projects,
CTO PT Sans Athan Group Jan 2025–Apr 2026, Rust Engineer Sep–Dec 2024,
freelance 2020–2024, named projects (Viswork/MyRTS confidential,
otel-rs/dotling/flakeenv) + Relora, and that the downloadable resume may
be refined/attached. Audit follow-ups applied the same day: AI/ML removed
from the hero/resume summary (no public proof project to back a
specialization claim), otel-rs/dotling/flakeenv unlinked (no public repos
under `ademrdev` — verified via GitHub API; only Relora is public), and
Kuningan location shown in the hero.

## Security headers & URLs

`static/_headers` ships Cloudflare Pages security headers (CSP, nosniff,
frame denial, referrer/permissions policy, HSTS) and immutable caching for
hashed assets. `trailingSlash = 'always'`, so canonical/hreflang/sitemap
URLs (`/`, `/en/`) match the prerendered output (`en/index.html`).
`static/og.png` (1200×630) is the Open Graph / Twitter card image.

## Design (redesign 2026-12-27)

Ade judged the first build's UI/UX weak across hero, layout, colors,
typography, and mobile. Redesign: dark-first "terminal lab" identity —
ink background with blueprint grid + rust glow, rust-amber accent,
signal-green reserved for availability, mono micro-labels, oversized
display type, terminal status panel in the hero (texture, never a boot
gate; the same facts are in prose), numbered sections, featured first
project, hairline experience rows, panelled skills/contact. Mobile-first:
section links collapse, CTAs go full-width, tap targets ≥44px. No
webfonts and no new dependencies — system stacks only, so performance,
CSP, and JS-off readability are unchanged. Content, claims, ID/EN copy,
contact form, resume, and security headers were not touched.

## Decisions log (2026-12-26)

- Direction B: recruiter-first redesign (instant hero, no boot gate).
- Canonical handle: `ademrdev` everywhere.
- Named projects + Relora; Viswork/MyRTS confidential, details on request.
- Indonesian primary + English; blog later, portfolio first.
- Cloudflare Pages + ademr.dev; $0 budget; no deadline.
- Push upstream at milestones only (conserve private CI minutes).
