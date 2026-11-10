# AGENTS.md

## Repo state

- The `tera` branch is a Rust/Tera template renderer. It replaced the old
  SolidJS app, which still lives on `master` and in pre-`1b08d01` history. Use
  `master` as the reference for the target output; do not merge its code into
  this branch.
- `src/templates/` holds the source templates; `output/` is generated and
  gitignored. Never edit `output/`.
- `.gitmodules` declares `cn-4.23-nova` and `park-ui` as reference-only
  submodules. They are not checked out and are not needed to build; do not run
  `git submodule update` unless asked.

## Commands

- `cargo run` renders every template once, then watches `src/templates`
  indefinitely. It has no exit condition, so leave running it to the user.
- `cargo check` is the verification step when one is requested. This branch
  has no tests, CI, linter config, or formatter config; do not invent test or
  lint commands.
- `cargo fmt` and `cargo clippy` are available for style/lint checks.

## Rendering behavior (`src/main.rs`)

- Paths are hard-coded constants: templates in `src/templates`, glob
  `src/templates/**/*.tsx`, output in `output`.
- Only `*.tsx` files are loaded. Other files are watched but never rendered.
- A template's output path mirrors its relative template path, so
  `src/templates/ui/button.tsx` writes `output/ui/button.tsx`.
- The Tera context is a single hard-coded `terra_context!` in `main()` (only
  `foo_class` today). Templates referencing any other variable fail; add new
  values there first.
- The first pass renders all templates. After that, only created/modified
  templates are re-rendered, with events coalesced for 100 ms. Changes to
  shared partials/includes do not re-render their dependents.
- A render error propagates out of `main()` and kills the watcher. Fix the
  template and restart.
- Deleting a template deletes its mirrored file under `output/`.

## Source layout

- `src/main.rs` owns the watcher, Tera setup, context, and render loop.
- `src/utils.rs` has filesystem helpers (`remove_path`).
- `src/prelude.rs` centralizes shared imports; modules use
  `use crate::prelude::*`.

## Target output

- The goal is a showcase app for a shadcn/ui v4.23.0 "nova" port built on Ark
  UI. SolidJS only for now; the UI layer is not packaged for external
  consumption.
- `morph` is a shared skeuomorphic variant, and the default theme is gruvbox.
- This layout comes from `master`; it is the target for emitted templates, not
  the current branch layout:
  - `src/app.tsx` mounts `FileRoutes`; `src/routes/**` is the file-based router.
  - `src/components/ui/` holds ported components;
    `src/components/*-showcase.tsx` renders demos; `src/routes/components/*.tsx`
    mounts a showcase. A new component normally touches all three places.
  - `#/*` maps to `src/*`. Use `#/...` imports, not relative chains.
  - `LightDarkShowcase` renders its children twice, once wrapped in `.dark`.
    Do not build separate light/dark demos.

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
- If the submodules are unavailable, use the web-hosted sources instead.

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
- For a new component, do not add `morph` unless requested. When it exists,
  `CvaShowcase` excludes it from the variant list and renders every other
  variant value twice: flat and with `morph: true`.
- Inline lucide icons as SVGs; do not add an icon dependency.
- In hybrid components, the wrapper's `class` targets the visual part (for
  example `Control`), while atomic parts accept their own `class`.
- After changing templates, stop; the user runs the renderer and inspects
  `output/`.

### React/Base UI to Solid/Ark mappings

- `className` -> `class`
- Base UI `data-checked` / `data-unchecked` -> Ark
  `data-[state=checked]` / `data-[state=unchecked]`
- `aria-invalid:` -> `data-[invalid]:`, driven by the Ark `invalid` prop
- `disabled:` -> `data-[disabled]:`
- `focus-visible:` -> `data-[focus-visible]:` when styling an Ark control
- `*-foreground` tokens -> `*-fg` tokens (`primary-fg`, `muted-fg`, ...)
- `bg-background` / `text-foreground` -> `bg-bg` / `text-fg`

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
- Emitted TSX follows the old Prettier style: no semicolons, double quotes,
  2 spaces, 80 columns, LF.
