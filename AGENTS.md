# AGENTS.md

## Agent conventions

Repo-independent working rules; where they conflict with a rule below, the
project-specific rule wins.

- **Decisions:** when choosing between known alternatives, present structured
  options — a concrete label and a one-line description each, recommended first
  — rather than an open-ended question. Keep open-ended questions for
  clarifying what to build.
- **Running things:** the user runs the app, renderer, linter, and builds, and
  verifies client behavior in the browser; do not start them or launch a
  headless browser/client harness unless asked (see `## Commands`). Install
  dependencies in one checkout only, never in a worktree; if they look missing
  there, ask.
- **Formatting:** run the project formatter after structural edits (moving,
  splitting, or renaming code) so diffs stay clean.
- **Git:** commits are the user's call. Read-only git (`status`, `diff`, `log`)
  is fine; never run `git add`, `commit`, `stash`, `reset`, or a file-changing
  `checkout`. Instead suggest one atomic conventional commit message with a
  subject of at most 50 characters, using `doc` (not `docs`) as the type. Give
  at most one suggestion per response. The exception is the branch-per-component
  workflow in `## Component port workflow`, which commits and merges on request.
- **Change discipline:** prefer small additive diffs and propose legacy cleanup
  separately. Reuse existing helpers and types instead of near-duplicates. Hoist
  inline handlers and nested helpers into named declarations before the
  `return`, and prefer a few small files over one large one.
- **Keeping this file current:** when a durable, non-obvious convention,
  command, gotcha, or user correction applies across projects, say so and
  propose a concise addition here, pruning anything stale. Skip task-specific
  trivia.

## Repo state

- The `tera` branch is a Rust/Tera template renderer. It replaced the old
  SolidJS app, which still lives on `master` and in pre-`1b08d01` history. Use
  `master` as the reference for the target output; do not merge its code into
  this branch.
- `templates/solid/` holds the source app; `output/` is generated and
  gitignored. With the default glob, output mirrors each source path relative
  to `templates/`, so `templates/solid/src/components/ui/button.tsx` writes
  `output/solid/src/components/ui/button.tsx`. Never edit `output/`.
- `context/` holds the CVA class strings used by the templates; see
  `## Component conventions`. Each component gets its own
  `context/<name>.json5` file; there is no shared index file.
- `.ignore` hides `cn-4.23-nova/`, `park-ui/`, and `templates/` from `grep`
  and `glob`; see `## Harness tools` before searching.
- `.gitmodules` declares `cn-4.23-nova` and `park-ui` as reference-only
  submodules. They are not needed to build and may be checked out locally;
  treat them as read-only and do not run `git submodule update` unless asked.

## Harness tools

Use the dedicated file tools for repository work; keep the shell for what they
cannot do.

- Read files with `read`, not `cat`, `head`, `tail`, `less`, or `wc`.
- List and find files with `glob`, not `ls`, `find`, or `tree`.
- Search contents with `grep`, not the shell's `grep`, `rg`, or `ag`. `.ignore`
  hides `templates/` from both `grep` and `glob`, so pass an explicit path
  inside it when searching or listing templates.
- Change files with `edit` (targeted) or `write` (full replacement), not `sed`,
  `awk`, `perl -i`, `tee`, redirection, or heredocs.
- Run one operation per shell call; do not chain commands or insert separators
  such as `echo "====";` or `printf '---'`.
- Use the shell only for the toolchain commands in `## Commands`, read-only
  version control inspection, and package/preview commands the user asked for.
  Prefer the project's documented commands over guessing. If no file tool covers
  a case, say so rather than substituting a shell equivalent.

## Commands

- `cargo run` renders every template, copies every non-template file, then
  watches `templates` indefinitely. It has no exit condition, so leave running
  it to the user.
- `cargo run -- --templates-dir DIR --templates-glob GLOB --output-dir DIR
  --context-dir DIR` overrides the defaults. The glob is resolved from the
  working directory (or an absolute path), and output paths are mirrored
  relative to the glob's static base, the part before the first `*` (the
  templates directory under the default glob). `--exclude GLOB` is repeatable
  and defaults to `node_modules`; passing it replaces the default. Exclude
  patterns are matched against the path relative to the templates directory and
  each path component. `--context-dir` defaults to `context`; every `*.json5`
  file directly inside is merged into the Tera context.
- `RUST_LOG` controls log verbosity. The default filter is `shadmorphic=info`;
  use `RUST_LOG=shadmorphic=debug` or `RUST_LOG=shadmorphic=trace` for per-file
  and event-level detail.
- `cargo check` is the verification step when one is requested. This branch
  has no Rust tests, CI, linter config, or formatter config; do not invent test
  or lint commands.
- `cargo fmt` and `cargo clippy` are available for style/lint checks.
- From `templates/solid/`, `bun format` runs Prettier over the app's TS, TSX,
  CSS, and Markdown, and `bun tsc` type-checks the app. Run both after each
  phase (see `## Component port workflow`); dependencies must be installed in
  that checkout first.
- The emitted app can be previewed from `output/solid` with Bun (`bun install`,
  `bun dev`); the user runs it. Dependencies may also be installed in
  `templates/solid`: `node_modules` is gitignored and excluded from copying, but
  `output/solid` still needs its own install to preview.

## Component port workflow

Ports are developed one component per branch-backed worktree, never directly on
`tera`.

1. Create a worktree on a new `port/<component>` branch named after the
   component, and spawn the port subagent in that worktree so its edits land on
   the branch. Do not install dependencies in the worktree; dependencies live in
   the main checkout only.
2. When the subagent finishes, merge the port branch into `tera`. Committing on
   the port branch and merging it into `tera` are the Git exception noted in
   `## Agent conventions`.
3. Mark the matching Plane work item Done once the branch is merged.
4. After every phase, run `bun format` and `bun tsc` in the main checkout and
   fix any type errors. Run them in the main checkout, not a worktree, because
   dependencies are installed there only.
5. Leave the renderer, dev server, and browser checks to the user; do not start
   them or a headless browser.
6. If port files appear untracked on `tera`, move them onto a port branch before
   continuing.

`navigation-menu` is ported from shadcn's Base UI version. Ark requires a `value`
on each `NavigationMenuItem`, the root wrapper renders the `ViewportPositioner`
and `Viewport` itself, and those viewport parts stay un-portalled so the
root-relative CSS variables and the `.dark` wrapper keep working.

## Rendering behavior (`src/main.rs`, `src/output.rs`, `src/watcher.rs`)

- Paths come from the CLI: `--templates-dir` defaults to `templates`,
  `--templates-glob` defaults to `<templates-dir>/**/*.tsx`, `--output-dir`
  defaults to `output`, and `--context-dir` defaults to `context`.
- Only files matched by the glob become Tera templates. By default that is
  `*.tsx`; all other files are copied to output unchanged and are not rendered.
  Keep a custom glob under the templates directory, since only that directory
  is watched.
- Tera delimiters are customized: variables use `<< … >>`, blocks use
  `<% … %>`, and comments use `<# … #>`. Avoid those literal sequences in
  emitted TSX; Tera will parse them.
- A template's output path mirrors its path relative to the glob's static base,
  the part of `--templates-glob` before the first `*`. With the default glob
  that is `--templates-dir`, so
  `templates/solid/src/components/ui/button.tsx` writes
  `output/solid/src/components/ui/button.tsx`. A deeper glob such as
  `templates/solid/**/*.tsx` would write `output/src/...` instead.
- The Tera context is built from every `*.json5` file directly inside
  `--context-dir` (default `context`). Files are discovered non-recursively,
  sorted by path, and deep-merged in that order: nested objects merge
  recursively, while later files replace scalars and arrays. The merged
  top-level keys become template variables via `Context::from_serialize`;
  templates referencing an unknown variable fail, so add values to a context
  file first. The directory is watched non-recursively; added, changed, or
  removed `.json5` files trigger a rescan and re-render every template. An
  invalid changed file logs a warning and keeps its last good value; an invalid
  new file is skipped; if no valid files remain, the previous context is kept.
  After each render pass, top-level context keys no template references are
  reported at warn level (best-effort static analysis, once per change).
- CVA class strings live in `context/*.json5` under `cm_<part>_cva` keys;
  components reference them as `<< cm_<part>_cva >>`. Add the key before
  referencing it, or rendering fails. Keys from all files share one namespace,
  so keep names unique. Each component gets its own
  `context/<name>.json5` file.
- At startup, every template is rendered, then every non-template file is
  copied. The watcher then listens recursively on the templates directory.
  Excluded paths are skipped during template loading, copying, and event
  handling.
- Create/modify/remove events are coalesced for 100 ms. For each batch,
  removals delete their mirrored output first, then Tera is fully reloaded and
  only the changed templates are re-rendered; changed non-templates are copied.
- Only created/modified templates are re-rendered. Changes to shared
  partials/includes do not re-render their dependents, so restart after
  touching one.
- A render error propagates out of `main()` and kills the watcher. Fix the
  template and restart.
- Deleting a source file deletes its mirrored output; deleting a directory
  removes the mirrored directory recursively.
- Directory creation events are ignored when mirroring; only files are copied.

## Source layout

- `src/main.rs` owns the CLI, watcher setup, Tera delimiters and glob loading,
  the render context, the startup render/copy pass, and the event loop.
- `src/watcher.rs` owns the notify handler (`NotifyHandler`, `WatchEvent`) and
  the 100 ms batch coalescing (`recv_batch`).
- `src/output.rs` owns `render_all`, `copy_all`, `apply_events`, and the
  mirroring helpers.
- `src/utils.rs` has filesystem helpers (`remove_path`).
- `src/prelude.rs` centralizes shared imports; modules use
  `use crate::prelude::*`.

## Template app layout

- The goal is a showcase app for a shadcn/ui v4.23.0 "nova" port built on Ark
  UI. SolidJS only for now; the UI layer is not packaged for external
  consumption.
- All paths below are relative to `templates/solid/`; `output/solid/` is the
  generated copy.
- `src/app.tsx` mounts `Router` with `FileRoutes`; `src/routes/**` is the
  file-based router. `src/routes/components/button.tsx` serves
  `/components/button`; `src/routes/index.tsx` lists every component from
  `src/lib/component-list.ts`.
- `src/components/ui/` holds the ported components;
  `src/components/*-showcase.tsx` renders demos; `src/routes/components/*.tsx`
  mounts a showcase. A new component normally touches all three places,
  `src/lib/component-list.ts` (the index list), and a `context/<name>.json5`
  file.
- `src/lib/` holds shared non-visual helpers. `maybe-portalled.tsx` provides
  `MaybePortalled`, the portal switch for floating components. Ports whose
  upstream primitive is React-only keep their headless behavior here too, for
  example `questionnaire.tsx` and `message-scroller.tsx`.
- `#/*` maps to `src/*` via `tsconfig.json`, and `vite.config.ts` enables
  `resolve.tsconfigPaths`. Use `#/...` imports, not relative chains.
- `vite.config.ts` holds the SolidStart v2 and Tailwind plugins
  (`solidStart()`, `nitro()`, `tailwindcss()`); there is no `app.config.ts`.
- `LightDarkShowcase` renders its children twice, once wrapped in `.dark`.
  Do not build separate light/dark demos.
- `package.json` uses the committed `bun.lock` and requires Node.js >= 24.

## Reference implementations

Two submodules are references, not runtime dependencies:

- `cn-4.23-nova/` is the upstream shadcn Nova source. Use
  `packages/ui/src/components/<name>.tsx` for the public API, visual target,
  and behavior. It is React/Base UI.
- Port shadcn's classes as literally as possible. Put the resulting strings in
  `context/` (see `## Component conventions`) and treat the upstream class
  strings as the styling source of truth; keep them verbatim and change them
  only where Solid/Ark markup or the token mappings below require it, or there
  are variable deviations like shadcn's `background` to shadmorphic's `bg`
  (and the `foreground` -> `fg` counterpart). Keep those deviations minimal
  and local.
- `park-ui/` is the Ark UI reference. Use
  `components/solid/src/components/ui/<name>.tsx` for Solid/Ark composition,
  `components/solid/src/examples/<name>/` for usage patterns, and
  `packages/preset/src/recipes/<name>.ts` for styling. Park UI uses Panda CSS
  slot recipes; translate them to CVA and Tailwind, and do not add Panda.
- If the submodules are unavailable, use the web-hosted sources instead. Do
  not fetch them into the working tree.
- The chart port is the exception: `src/components/ui/chart.tsx` copies
  solid-ui's Chart.js implementation (https://solid-ui.com/r/charts.json), not
  shadcn's Recharts chart. Follow its data API instead of shadcn's chart parts.

### Choosing a component API

shadcn commonly exports one wrapper component. Park UI commonly exports atomic
styled parts. For now, default to shadcn's composition structure: keep its part
names, grouping, and call-site shape, and do not add extra atomic parts or new
wrapper layers unless the user asks.

When the references disagree on API shape or granularity, stop and ask the user
which convention to use. Present these options with pros and cons:

1. shadcn wrapper: closest to upstream, simple call sites, but hides Ark's
   parts and is less composable.
2. park-ui atomic: closest to Ark/park-ui, composable labels and indicators,
   but verbose call sites and a larger styling surface.
3. hybrid: a callable wrapper plus exported parts; flexible, but a larger API
   and more maintenance.

Do not choose silently. Present them as the structured options described in
`## Agent conventions`, and record the decision here.

Components not listed use shadcn's composition as-is. The ported component
list is `templates/solid/src/components/ui/`; do not mirror it here. Rows below
record non-default conventions and local API deviations.

| Component | Convention     | API surface                                                                                                                                                    |
| --------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button    | shadcn wrapper | `<Button />`; upstream `variant` is renamed `scheme`; `morph` is an opt-in boolean variant                                                                     |
| Checkbox  | hybrid         | `<Checkbox />` plus `Checkbox.Root`, `.Control`, `.Indicator`, `.Label`, `.HiddenInput`                                                                        |
| RadioGroup | hybrid        | `<RadioGroup />`, `<RadioGroupItem />` plus `RadioGroupItem.Root`, `.Control`, `.Indicator`, `.HiddenInput`, `.Text`                                           |
| Table     | shadcn atomic  | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`; `Table` adds an overflow container                    |
| Tabs      | park-ui atomic | `TabsRoot`, `TabsRootProvider`, `TabsList`, `TabsTrigger`, `TabsContent`, `TabsIndicator`, `TabsContext`; `default`/`line` on `TabsList`                       |
| Tooltip   | hybrid         | `<Tooltip content trigger showArrow portalled />` plus `Tooltip.Root`, `.RootProvider`, `.Trigger`, `.Positioner`, `.Content`, `.Arrow`, `.ArrowTip`, `.Context`; positioning on Root; `Content` bundles portal + positioner + arrow |
| Dialog    | hybrid         | `<Dialog trigger title description footer showCloseButton portalled />` plus `Dialog.Root`, `.RootProvider`, `.Trigger`, `.Content`, `.Header`, `.Footer`, `.Title`, `.Description`, `.Close`, `.Overlay`, `.Context`; `Content` bundles portal + overlay + positioner + close button |
| Calendar  | shadcn wrapper | `<Calendar selectionMode value onValueChange numOfMonths buttonVariant captionLayout showOutsideDays />` over Ark `DatePicker`, plus `CalendarDayButton` (styled `TableCellTrigger`); Ark-native props replace `react-day-picker`'s `mode`/`selected`/`onSelect`, there is no `components` override, and week numbers are unsupported |
| Carousel  | shadcn wrapper | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `useCarousel` over Ark `Carousel`; root props are Ark's (`spacing`, `slidesPerPage`, `page`/`onPageChange`, `loop`, `autoplay`), embla's `opts`/`plugins`/`setApi`/`CarouselApi` are dropped, and `slideCount` plus a per-item `index` are required |
| Chart | solid-ui Chart.js | `Chart`, `BarChart`, `BubbleChart`, `DonutChart`, `LineChart`, `PieChart`, `PolarAreaChart`, `RadarChart`, `ScatterChart` over Chart.js; charts take `{ labels, datasets }` data and create the canvas in `onMount`; missing dataset colors are filled from `--chart-1..5` by the `app-colors` plugin; the tooltip is a single HTML element appended to `document.body`; there is no shadcn `ChartContainer`/`ChartTooltipContent` API |
| Questionnaire | shadcn flat parts | `Questionnaire`, `QuestionnaireProgress`, `QuestionnaireItem`, `QuestionnaireTitle`, `QuestionnaireDescription`, `QuestionnaireChoices`, `QuestionnaireChoice`, `QuestionnaireChoiceDescription`, `QuestionnaireInput`, `QuestionnaireError`, `QuestionnaireActions`, `QuestionnairePrevious`, `QuestionnaireSkip`, `QuestionnaireNext`, `QuestionnaireSubmit`; headless state lives in `src/lib/questionnaire.tsx`; nav buttons take `scheme`, not upstream `variant` |
| Message Scroller | shadcn flat parts | `MessageScrollerProvider`, `MessageScroller`, `MessageScrollerViewport`, `MessageScrollerContent`, `MessageScrollerItem`, `MessageScrollerButton`, `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility`; controller lives in `src/lib/message-scroller.tsx`; the button takes `scheme` and has no `render` prop |
| Trace | shadcn flat parts | `Trace`, `TraceLine`, `TraceIcon`, `TraceTitle`, `TraceDescription`, `TraceCollapsible`, `TraceCollapsibleTrigger`, `TraceCollapsibleContent`; `TraceLine` takes `status`; Ark collapsible uses `--height` |
| Toggle Group | shadcn wrapper | `ToggleGroup`, `ToggleGroupItem` over Ark `ToggleGroup`; root takes `spacing` plus toggle `variant`/`size`, items inherit them through context; `spacing={0}` joins the borders |
| Sidebar | shadcn flat parts | full shadcn part list plus `useSidebar`; `SidebarMenuButton` keeps `isActive`/`tooltip` and `Sidebar` adds `portalled`; `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarMenuButton`, `SidebarMenuAction`, and `SidebarMenuSubButton` take both `as` and `asChild` (`asChild` wins) |
| Navigation Menu | shadcn flat parts | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuPositioner`, `navigationMenuTriggerStyle`; Ark requires `value` on each item; the root renders a shared `ViewportPositioner` + `Viewport` (not portalled), and `align` maps to the positioner, aligning the panel to the active trigger through `--viewport-x`; import it from `@ark-ui/solid/navigation-menu` because 5.40's root barrel omits it |

### Headless behavior ports

Some Nova components are thin wrappers over React-only `@shadcn/react`
primitives (`questionnaire`, `message-scroller`). Reimplement that behavior in
`src/lib/<name>.tsx` with Solid state and native observers; the styled
`src/components/ui/<name>.tsx` only composes it. Do not add `@shadcn/react`, do
not add `render` props, and map upstream Button `variant` to `scheme`. Keep
observers, rAF work, and timers in `onMount`/effects with cleanup so SSG remains
DOM-free.

### Porting checklist

1. Read both references for the component.
2. Add or update `templates/solid/src/components/ui/<name>.tsx`.
   - Add the component's class strings to `context/<name>.json5` as
     `cm_<part>_cva` keys, starting
     from the upstream shadcn strings and preserving them verbatim where
     possible; adapt only the documented Solid/Ark and token mappings.
     Reference each key from the component as `<< cm_<part>_cva >>`; do not
     inline the class strings in the TSX.
   - Compose Ark UI primitives and style with CVA where variants exist.
   - Mirror shadcn's part list, names, and grouping; do not invent extra atomic
     parts or wrapper layers unless requested.
   - Use `defineCvaConfig` when variants need literal inference. Variant-less
     parts reference their context key directly in `class` instead of wrapping
     it in a base-only `cva`.
   - Use `cm` only when merging two or more class sources (base, variants,
     caller); a part with one class source uses its placeholder directly. Use
     `splitProps` for prop forwarding.
   - Add `data-slot` only when a shipped class references it (for example
     `tooltip-content` used by Kbd) or Ark has no primitive for that element.
     Confirm the part renders DOM before adding one, and never put slots on
     renderless roots.
   - For floating components, follow `## Floating components` (root
     `positioning`, `MaybePortalled`, render-prop trigger, inline showcase).
   - Ignore `morph` unless explicitly requested.
   - Inline lucide icons as SVGs; do not add an icon dependency.
   - In hybrid components, the wrapper's `class` targets the visual part (for
     example `Control`), while atomic parts accept their own `class`.
3. Add `templates/solid/src/components/<name>-showcase.tsx`.
   - Use `CvaShowcase` only when the component has CVA variants.
   - Otherwise render a state/props matrix.
   - For hybrid components, demonstrate both the wrapper and the parts.
4. Add `templates/solid/src/routes/components/<name>.tsx` wrapping the showcase
   in `LightDarkShowcase`.
5. Add the component to `templates/solid/src/lib/component-list.ts` so it
   appears on the index route.
6. Stop after writing the component, its context keys, showcase, route, and
   list entry. The user runs the renderer and inspects `output/`.

### React/Base UI to Solid/Ark mappings

- `className` -> `class`
- Base UI `data-checked` / `data-unchecked` -> Ark
  `data-[state=checked]` / `data-[state=unchecked]`. Ark radio's `data-active`
  marks hover/press (`activeValue`), not selection; never use it for checked
  styling.
- Base UI `data-open` / `data-closed` -> Ark
  `data-[state=open]` / `data-[state=closed]`
- `aria-invalid:` -> `data-[invalid]:`, driven by the Ark `invalid` prop
- `disabled:` -> `data-[disabled]:`
- `focus-visible:` -> `data-[focus-visible]:` when styling an Ark control
- Base UI `side` / `align` / `sideOffset` / `alignOffset` -> Ark `positioning`
  on the root (`placement`, `offset.mainAxis`, `offset.crossAxis`)
- Base UI `render` -> Ark `asChild` render prop
- shadcn `Arrow` -> Ark `Arrow` (size/background vars) + `ArrowTip` (rotated
  and colored by Ark)
- `*-foreground` tokens -> `*-fg` tokens (`primary-fg`, `muted-fg`, ...)
- `bg-background` / `text-foreground` -> `bg-bg` / `text-fg`

## Component conventions

- Compose Ark UI primitives (`@ark-ui/solid`, or the `ark.*` namespace).
  `Button` is the exception: it renders a plain `<button>` but takes
  `ComponentProps<typeof ark.button>`.
- Ark `MenuItemGroupLabel` (our `DropdownMenuLabel`) requires an enclosing
  `MenuItemGroup` (`DropdownMenuGroup`); a label placed directly inside
  `DropdownMenuContent` throws `useMenuItemGroupContext returned undefined`.
- Define CVA configs with `defineCvaConfig({...})` from `#/utils/cva-types` so
  variant literal types survive; derive prop types with `VariantProps` and
  `ComponentProps<typeof ark.…>`. Variant-less parts reference their context
  key directly in `class`; only variant-bearing components use `cva`.
- Prefer Ark namespace prop types (`TooltipPrimitive.RootProps`,
  `TriggerProps`, ...) when they exist; use `ComponentProps<typeof ark.x>` for
  plain factory elements.
- Keep class strings in `context/<name>.json5` as `cm_<part>_cva` keys, and
  reference them from the component, either as a `cva` base or directly
  in `class`. Do not inline the strings in the TSX. Keys from all context
  files merge into one namespace, so keep them unique.
- Name class helpers `<part>Variants` (for example `buttonVariants` and
  `checkboxControlVariants`), and export the config as `<name>Cva` when a
  showcase needs it (for example `buttonCva`).
- Use `cm` from `#/utils/cm` (not a `cn` helper) only when merging two or more
  class sources (base, variants, caller); a part with one class source uses its
  placeholder directly.
- Use `splitProps` to peel off `class`/variant props before forwarding the rest.
  Name the tuple `[lprops, rprops]` as in `button.tsx`, and forward `rprops`.
  Do not destructure Solid props.
- Plain elements that upstream makes polymorphic with `render` accept both `as`
  (tag or component via Solid `Dynamic`) and `asChild` (a render prop receiving
  an accessor); `asChild` wins when both are set. Merge through a reactive
  `mergeProps` proxy so event handlers and data attributes survive; see
  `sidebar.tsx`.
- Solid JSX values are getters: every read creates the nodes again and burns an
  SSR hydration key. Resolve each JSX-valued prop once before using it in more
  than one place, for example `const footer = children(() => lprops.footer)`
  and then `footer()`. Reading it once for a `Show` condition and again as
  children duplicates DOM and causes hydration mismatches. Do not switch to
  `<Show keyed>` for this: on floating content it breaks the hydration template
  lookup with `template is not a function`.
- `children()` runs eagerly in the component body. A wrapper that renders its
  own Ark `Root` therefore resolves its JSX props *above* that root's provider,
  so any part that reads the root's context (for example a `CloseTrigger` in a
  `footer`) throws when created. Extract an internal `<Name>Body` component and
  render it as the content's child so the props resolve inside the provider; see
  `alert-dialog.tsx`, `dialog.tsx`, `sheet.tsx`, `drawer.tsx`, `popover.tsx`,
  and `command.tsx`. Parts that render inside a root the caller supplies are
  safe to resolve in place.
- Where a component exposes an invalid state, accept an `invalid` prop and
  emit `data-invalid` (see `input.tsx` and `textarea.tsx`).
- For a new component, do not add `morph` unless requested. Today only
  `Button` has it. `CvaShowcase` excludes it from the variant list and renders
  the second `morph` row only when the config declares a `morph` variant.
- Inline lucide icons as SVGs; do not add an icon dependency.
- In hybrid components, the wrapper's `class` targets the visual part (for
  example `Control`), while atomic parts accept their own `class`. Re-export
  the remaining Ark primitives on the wrapper when they exist.
- Radio choice cards use `RadioGroupItem.Root` as the card label and apply
  `fieldLabelClass` from `#/components/ui/field` for the card chrome. Do not
  wrap a radio item in `FieldLabel`; Ark's item root must stay a label, and
  nesting it inside `FieldLabel` produces a label inside a label.

## Floating components

Applies to tooltip, dialog, and the later popover, menu, select, combobox,
sheet, and toast ports.

- Position through Ark, not shadcn: pass `positioning` (`placement`,
  `offset.mainAxis`, `offset.crossAxis`) to the Ark root. Never add
  content-level `side`/`align`/`sideOffset`/`alignOffset` props.
- Build one callable wrapper and attach the raw Ark namespace:
  `Object.assign(Wrapper, { ...Primitive, Trigger, Content })`. The spread
  re-exports the rest of the primitives when available; override only the parts
  that need styling or props.
- Do not wrap renderless roots, and do not add API-parity stubs such as a
  provider or popup with no behavior.
- Ark's `asChild` is a render prop. Wrappers forward `trigger` typed as
  `NonNullable<TriggerProps["asChild"]>` instead of wrapping interactive
  children in an extra element.
- Portals go through `MaybePortalled` from `#/lib/maybe-portalled`; expose
  `portalled?: boolean` (default `true`). Showcases pass `portalled={false}` so
  `LightDarkShowcase`'s `.dark` wrapper applies. Ad-hoc portal logic should
  migrate to the helper when the component is touched.
- Keep Ark defaults (`placement: "bottom"`, zero offset); demos opt into
  shadcn spacing with `offset: { mainAxis: 4 }`.
- Arrow vars (`--arrow-size`, `--arrow-background`) belong on `Arrow`;
  `ArrowTip` is rotated and colored by Ark. Do not copy shadcn's arrow offsets
  or a second rotation.
- Floating demos render inline and may use `open` to show both previews. Modal
  demos must not use `defaultOpen`, because the showcase renders twice.

## Debugging

- "Types pass but the client does not work" is usually a hydration or runtime
  problem. Ask the user to reproduce and share the browser console instead of
  re-reading the markup; do not launch a browser yourself.
- Solid reports `Hydration Mismatch. Unable to find DOM nodes for hydration
  key: …`. That key is the node the client tried to hydrate: compare it with
  the `data-hk` attributes in the SSR HTML. A key that exists on the client but
  not in the server output means the client created an extra element, commonly
  by reading a JSX prop twice (see `## Component conventions`).
- The SolidStart dev toolbar's `source-map-js` `SourceMapConsumer` import error
  is dev-only dependency interop, not a component bug; it only breaks the
  source-mapped error overlay.

## Styling

- Tailwind v4 CSS-first config: there is no `tailwind.config.*`. Tokens live in
  `templates/solid/src/app.css`; dark mode is the custom `.dark` variant.
- Prefer semantic utilities such as `bg-bg`, `text-fg`, `bg-primary`,
  `text-primary-fg`, `border-border`, and `bg-muted`. Raw Tailwind palette
  colors bypass the gruvbox theme.
- Only variables mapped under `@theme inline` become utilities. `--color-bg`
  exists but `--color-background` does not, so `bg-background` is not valid.
  Add the mapping in `app.css` before using a new token.
- Floating placement animations use Ark's `data-[side=…]` attributes; do not
  add side props just to drive them.
- `app.css` imports `shadcn/tailwind.css`, which supplies the shadcn variants
  (`data-open`, `data-closed`, `data-checked`, `data-unchecked`,
  `data-selected`, `data-disabled`, `data-active`, `data-horizontal`,
  `data-vertical`), the `shimmer*` utilities, the `scroll-fade*` utilities, and
  `no-scrollbar`. Use those names when porting classes; do not redefine them
  in `app.css`. Upstream `scrollbar-thin` and
  `scrollbar-thumb-*`/`scrollbar-track-*` have no local utility; they are
  no-ops unless a scrollbar plugin is added.
- Chart dataset colors are filled from `--chart-1..5` by the small `app-colors`
  plugin in `chart.tsx`: opaque borders, 50% backgrounds, and per-slice colors
  for pie/doughnut/polarArea. Axis, legend, and text defaults use the gruvbox
  `--gray` value. Datasets may still set their own colors.
- Emitted TSX follows `templates/solid/.prettierrc`: no semicolons, double
  quotes, 2 spaces, 80 columns, LF, and `trailingComma: "es5"`.
  `prettier-plugin-tailwindcss` sorts classes using `app.css`; its
  `tailwindFunctions` list is `cn` and `cva`, so classes inside `cm(...)` are
  not sorted automatically.

## Self-learning

Harvest hard-won workflows into reusable Agent Skills (a `SKILL.md` at the root
of a named skill directory, project- or user-scoped). Do it when the moment
arises, then tell the user the path and what it captured.

- **Recognize the moment:** a task that only worked after several attempts; a
  project fact discovered along the way (where credentials and env vars live, a
  required order, a non-obvious command); a recurring operational workflow
  (deploy, database access, migrations, live verification); or an explicit
  "remember this".
- **Skill, note, or skip:** a multi-step reusable procedure becomes a skill; a
  single fact or one-line correction belongs in a lightweight note; anything
  unlikely to recur is skipped.
- **Promotion rule:** write a skill only when all three hold — a passing check
  verified the path (record it), a named failure pattern it avoids, and at least
  one ruled-out dead-end with the reason. Otherwise leave a tentative note
  marked unverified, and say the path is not promotable.
- **Procedure:** apply the promotion rule; choose project scope unless the path
  generalizes, and pick a specific name; dedupe against existing skills and
  notes, updating rather than duplicating; distill the golden path (commands,
  paths, required order, and the dead-ends) while the conversation is fresh;
  write it; report the path. Confine the write to the skills directory — no
  project edits, builds, or resuming the original task.
- **Gotchas:** never write secret values — record only where they live (env var
  name, selector function, MCP tool, vault entry). `name` must equal the
  directory name and use lowercase `a-z`/`0-9`/hyphens with no leading,
  trailing, or doubled hyphen. Capture procedures, not one-off answers, and
  keep the failures alongside the win. Keep `SKILL.md` under ~500 lines and
  push detail into `references/` or `assets/`.
- Read the installed `self-learning` skill's `references/skill-authoring.md` and
  `assets/SKILL.template.md` before writing a new skill.
