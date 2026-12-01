# SourceInIndia.com

B2B industrial sourcing and procurement web platform connecting overseas engineering and procurement teams with qualified Indian manufacturers.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript strict)
- **Package Manager:** `pnpm`
- **Styling:** Tailwind CSS v4 + CSS variable Blueprint tokens (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Motion & UI:** Framer Motion (reduced-motion safe), Lucide React, Zustand
- **Forms & Validation:** React Hook Form + Zod
- **Content:** Typed TypeScript data modules + MDX (`next-mdx-remote`, `gray-matter`)
- **Backend Adapters:** Supabase (Postgres + private `rfq-files` bucket), Resend, Cloudflare Turnstile (with graceful dev mock adapters when env vars are omitted)

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Visit `http://localhost:3000/design-system` in development to inspect the Blueprint design tokens and primitive components (disabled in production builds).

## Quality Checks

```bash
pnpm lint
pnpm typecheck
pnpm build
```

See [docs/IMAGE_GUIDE.md](docs/IMAGE_GUIDE.md) for replacing Blueprint SVG placeholders with production WebP photography.
