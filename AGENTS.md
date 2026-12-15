<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Commands

- npm is the package manager (`package-lock.json`; the yarn/pnpm/bun alternatives in `README.md` are boilerplate).
- `npm run dev` / `npm run build` / `npm run lint` — lint is bare `eslint` on ESLint 10 flat config (`eslint.config.mjs`); it covers the whole repo and currently passes clean.
- There is **no typecheck script and no test suite**. Verify with `npx tsc --noEmit` (currently clean), then `npm run build`. Order: lint → typecheck → build.
- Sandbox gotcha: if `npm run *` dies with `/usr/bin/env: 'bash': No such file or directory`, bypass npm scripts via `node node_modules/eslint/bin/eslint.js`, `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/next/dist/bin/next dev`.

## Toolchain quirks

- Next.js 16.5.0 with breaking changes vs. training data — read `node_modules/next/dist/docs/` (`llms.txt` indexes it) before using Next APIs. Root layout uses the typed `LayoutProps<"/">` prop.
- `next.config.ts` sets `cacheComponents: true`, `partialPrefetching: true`, and `reactCompiler: true` (React Compiler is active via `babel-plugin-react-compiler` — don't add manual memoization).
- Tailwind CSS v4 with **no** `tailwind.config.*` — theming lives in `src/app/globals.css` (`@import "tailwindcss"`, `@theme inline`), compiled through the `@tailwindcss/turbopack` loader rule in `next.config.ts`. Don't create a config file.
- `cn` comes from `@/lib/utils`, which re-exports the `cn` npm package (official shadcn-ui clsx + tailwind-merge replacement). Do not hand-roll the classic helper.
- UI stack is shadcn/ui (`components.json`, style `base-nova`) layered with HeroUI v3 — `globals.css` imports both `@heroui/styles` and `shadcn/tailwind.css`. Add shadcn primitives with the shadcn CLI into `src/components/ui`.
- Path alias: `@/*` → `src/*`.

## Auth setup (incomplete)

- better-auth server config: `src/lib/auth.ts` (MongoDB adapter, database `bazardor`, email+password + GitHub social); client: `src/lib/auth-client.ts`.
- **No API route mounts the better-auth handler yet** — every `authClient.*` call fails until you add the `src/app/api/auth/[...all]/route.ts` catch-all.
- `.env` is gitignored (`.env*`). Required keys: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `MONGODB_URL`. `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET` are read by `src/lib/auth.ts` but are missing from `.env`.

## Repo shape

- Single Next.js app, not a monorepo: `src/app` App Router (auth pages under the `src/app/(auth)/` route group), `src/components/ui` shadcn primitives, `src/lib` auth + utils. `README.md` is stock create-next-app — trust `package.json` and this file instead.
- No CI (`.github/`) and no pre-commit hooks — nothing runs checks for you.
