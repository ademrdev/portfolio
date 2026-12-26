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
server-side, silently drops honeypot spam, and forwards to the URL in the
`CONTACT_WEBHOOK_URL` environment variable, configured in the Cloudflare
Pages project settings — never commit the value. Without it the endpoint
returns 503 and the UI shows its error state rather than faking success.
In local `vite preview` there is no Function runtime, so submission shows
the error state; use `wrangler pages dev` to test the endpoint locally.

## Resume

`static/resume.pdf` is a refined one-page resume generated from the same
verified claims as the site (6+ years, 10+ projects, CTO/Rust/freelance
history, named projects + Relora). It intentionally contains no email or
phone; contact goes through the site form.

## Dependency policy

Dependencies are kept at the newest maintained versions (verified against
the npm registry on 2026-12-26). Two deliberate exceptions:

- `typescript` stays on 6.x: TypeScript 7.1.2 needs
  `@sveltejs/ts-content-mapper`, which currently has a peer-dependency
  conflict in this tree; svelte-check is clean on 6.0.3.
- `@types/node` stays on 24.x to match the Node 24 runtime used to build.

## Decisions log (2026-12-26)

- Direction B: recruiter-first redesign (instant hero, no boot gate).
- Canonical handle: `ademrdev` everywhere.
- Named projects + Relora; Viswork/MyRTS confidential, details on request.
- Indonesian primary + English; blog later, portfolio first.
- Cloudflare Pages + ademr.dev; $0 budget; no deadline.
- Push upstream at milestones only (conserve private CI minutes).
