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

These commands are for the main checkout and the user. Do not run install,
format, build, or dev commands from a worktree.

## Worktrees and shell use

Assume a worktree has no submodules and no `node_modules`. Treat submodule
directories as unavailable: do not inspect `.gitmodules`, run `git submodule`,
or read git config. Do not initialize or update submodules, install
dependencies, or locate the main checkout.

Avoid shell commands. Use the dedicated `read`, `glob`, and `grep` tools for
inspection instead of shell commands like `cat`, `ls`, `find`, `grep`, `sed`,
`diff`, or `git`. Stay in the current directory. Do not run or check for
Prettier, builds, typechecks, transpiler checks, or dev servers; the user
handles formatting and verification.

Only use shell when no dedicated tool can do the job, and keep those calls to
a minimum.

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

## Reference implementations

Two submodules are references, not runtime dependencies:

- `cn-4.23-nova/` is the upstream shadcn Nova source. Use
  `packages/ui/src/components/<name>.tsx` for the public API, visual target,
  and behavior. It is React/Base UI.
- `park-ui/` is the Ark UI reference. Use
  `components/solid/src/components/ui/<name>.tsx` for Solid/Ark composition,
  `components/solid/src/examples/<name>/` for usage patterns, and
  `packages/preset/src/recipes/<name>.ts` for styling. Park UI uses Panda CSS
  slot recipes; translate them to CVA and Tailwind, and do not add Panda.
- Worktrees normally have empty submodules. Do not read `.gitmodules`, run
  `git submodule status`, or look them up in git config to find their URLs
  or revisions; use the web-hosted reference sources instead.

### Choosing a component API

shadcn commonly exports one wrapper component. Park UI commonly exports atomic
styled parts. When the references disagree on API shape or granularity, stop
and ask the user which convention to use. Present these options with pros and
cons:

1. shadcn wrapper: closest to upstream, simple call sites, but hides Ark's
   parts and is less composable.
2. park-ui atomic: closest to Ark/park-ui, composable labels and indicators,
   but verbose call sites and a larger styling surface.
3. hybrid: a callable wrapper plus exported parts; flexible, but a larger API
   and more maintenance.

Do not choose silently. Record the decision here.

The checkbox follows the hybrid convention: `<Checkbox />` plus
`Checkbox.Root`, `Checkbox.Control`, `Checkbox.Indicator`, `Checkbox.Label`,
and `Checkbox.HiddenInput`.

The table follows the shadcn atomic convention: `Table`, `TableHeader`,
`TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, and
`TableCaption`, each with a base-only `cva`.

The tabs follow the park-ui atomic convention: `TabsRoot`, `TabsRootProvider`,
`TabsList`, `TabsTrigger`, `TabsContent`, `TabsIndicator`, and `TabsContext`,
with shadcn Nova's `default`/`line` variants on `TabsList`.

The input follows the shadcn wrapper convention: `<Input />` wraps `ark.input`,
with an `invalid` prop that emits `data-invalid`.

### Porting checklist

1. Read both references for the component.
2. Add or update `src/components/ui/<name>.tsx`.
   - Compose Ark UI primitives and style with CVA.
   - Keep upstream variants with `defineCvaConfig`; for variant-less ports,
     export a base-only `cva(...)`.
   - Use `cm` for class merging and `splitProps` for prop forwarding.
   - Ignore `morph` unless explicitly requested.
   - Inline lucide icons as SVGs; do not add an icon dependency.
   - In hybrid components, the wrapper's `class` targets the visual part (for
     example `Control`), while atomic parts accept their own `class`.
3. Add `src/components/<name>-showcase.tsx`.
   - Use `CvaShowcase` only when the component has CVA variants.
   - Otherwise render a state/props matrix.
   - For hybrid components, demonstrate both the wrapper and the parts.
4. Add `src/routes/components/<name>.tsx` wrapping the showcase in
   `LightDarkShowcase`.
5. Stop after writing the component, showcase, and route. The user runs the
   formatter and checks `/components/<name>`.

### React/Base UI to Solid/Ark mappings

- `className` -> `class`
- Base UI `data-checked` / `data-unchecked` -> Ark
  `data-[state=checked]` / `data-[state=unchecked]`
- `aria-invalid:` -> `data-[invalid]:`, driven by the Ark `invalid` prop
- `disabled:` -> `data-[disabled]:`
- `focus-visible:` -> `data-[focus-visible]:` when styling an Ark control
- `*-foreground` tokens -> `*-fg` tokens (`primary-fg`, `muted-fg`, ...)
- `bg-background` / `text-foreground` -> `bg-bg` / `text-fg`

## Component conventions

- Compose Ark UI primitives (`@ark-ui/solid`, or the `ark.*` namespace) and
  style them with `class-variance-authority`.
- Define CVA configs with `defineCvaConfig({...})` from `#/utils/cva-types` so
  variant literal types survive; derive prop types with `VariantProps` and
  `ComponentProps<typeof ark.…>`.
- Use `cm` from `#/utils/cm` (not a `cn` helper) to merge base, variant, and
  caller classes.
- Use `splitProps` to peel off `class`/variant props before forwarding the rest.
  Name the tuple `[lprops, rprops]` as in `button.tsx`, and forward `rprops`.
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
  classes are sorted via `prettier-plugin-tailwindcss` using `src/app.css`. Do
  not run the formatter from a worktree.
