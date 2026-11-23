import { A } from "@solidjs/router"
import { For } from "solid-js"
import { componentList } from "#/lib/component-list"

export default function IndexPage() {
  return (
    <main class="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-6 sm:p-10">
      <header class="flex flex-col gap-1">
        <h1 class="font-heading text-3xl font-semibold">Components</h1>
        <p class="text-sm text-muted-fg">
          {componentList.length} shadcn/ui components ported to Ark UI and
          SolidJS.
        </p>
      </header>

      <ul
        class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Components"
      >
        <For each={componentList}>
          {(component) => (
            <li>
              <A
                href={`/components/${component.slug}`}
                class="flex items-center justify-between gap-2 rounded-lg border
                  border-border bg-card px-3 py-2 text-card-fg transition-colors
                  hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50
                  focus-visible:outline-none"
              >
                <span class="font-medium">{component.name}</span>
                <code class="text-xs text-muted-fg">/{component.slug}</code>
              </A>
            </li>
          )}
        </For>
      </ul>
    </main>
  )
}
