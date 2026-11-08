# AGENTS.md

## Project

Showcase app for a shadcn/ui v4.23.0 "nova" port built on Ark UI. SolidJS only
for now; the UI layer is not packaged for external consumption.

## Commands

Use Bun and the committed `bun.lock`. `pnpm-lock.yaml` is stale and must not be
used to install. Node.js >= 24 is required.

```bash
bun install
bun run dev       # Vite + SolidStart dev server
bun run build     # produces Nitro output in .output/
bun run start     # node .output/server/index.mjs, after build
bun run preview
bun run format    # Prettier, all ts/tsx/css/md
```

There is no test runner, linter, or typecheck script, and TypeScript is not
installed (`tsc` is unavailable). Do not invent `test`, `lint`, or `typecheck`
commands.

## Structure and routing

- `src/app.tsx` is the SolidStart app root; it mounts `FileRoutes` from
  `@solidjs/start/router`.
- `src/routes/**` is the file-based router. `src/routes/components/button.tsx`
  serves `/components/button`; there is no index route.
- `#/*` maps to `src/*` (see `tsconfig.json` and `vite.config.ts`). Use `#/...`
  imports, not relative chains.
- `vite.config.ts` holds all framework config for SolidStart v2 (`solidStart()`,
  `nitro()`, Tailwind). There is no `app.config.ts`.
- `src/components/ui/` contains the actual ported components.
  `src/components/*-showcase.tsx` renders variant demos, and
  `src/routes/components/*.tsx` mounts them. A new component normally touches
  all three places.
- `LightDarkShowcase` renders its children twice, once wrapped in `.dark`.
  Don't build separate light/dark demos.

## Component conventions

- Compose Ark UI primitives (`@ark-ui/solid`, or the `ark.*` namespace) and
  style them with `class-variance-authority`.
- Define CVA configs with `defineCvaConfig({...})` from `#/utils/cva-types` so
  variant literal types survive; derive prop types with `VariantProps` and
  `ComponentProps<typeof ark.…>`.
- Use `cm` from `#/utils/cm` (not a `cn` helper) to merge base, variant, and
  caller classes.
- Use `splitProps` to peel off `class`/variant props before forwarding the rest.
  Do not destructure Solid props.
- `morph` is the shared boolean skeuomorphic variant. `CvaShowcase` excludes it
  from the variant list and renders every other variant value twice: flat and
  with `morph: true`. Add `morph` styles where relevant instead of hard-coding
  them in showcases.

## Styling

- Tailwind v4 CSS-first config: there is no `tailwind.config.*`. Tokens live in
  `src/app.css`; dark mode is the custom `.dark` variant.
- Prefer semantic utilities such as `bg-bg`, `text-fg`, `bg-primary`,
  `text-primary-fg`, `border-border`, and `bg-muted`. Raw Tailwind palette
  colors bypass the gruvbox theme.
- Only variables mapped under `@theme inline` become utilities. `--color-bg`
  exists but `--color-background` does not, so `bg-background` is not valid;
  `info`, `success`, `warning`, and `error` also have CSS vars but no utility
  mappings yet. Add the mapping in `app.css` before using a new token.
- Prettier: no semicolons, double quotes, 2 spaces, 80 columns, LF. Tailwind
  classes are sorted via `prettier-plugin-tailwindcss` using `src/app.css`.
