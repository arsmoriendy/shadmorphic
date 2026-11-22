"use client"

import { Show } from "solid-js"
import { MOBILE_BREAKPOINT, useIsMobile } from "#/lib/use-mobile"

export default function UseMobileShowcase() {
  const isMobile = useIsMobile()

  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Viewport</h2>
        <div
          class="flex w-fit items-center gap-2 rounded-md border border-border
            bg-muted px-3 py-2 text-sm"
        >
          <span class="text-muted-fg">Current mode:</span>
          <Show when={isMobile()} fallback={<span>Desktop</span>}>
            <span>Mobile</span>
          </Show>
        </div>
        <p class="text-sm text-muted-fg">
          Resize the window below or above {MOBILE_BREAKPOINT}px to see the
          value update.
        </p>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Conditional layout</h2>
        <div
          class="grid gap-2"
          classList={{
            "grid-cols-1": isMobile(),
            "grid-cols-2": !isMobile(),
          }}
        >
          <div class="rounded-md border border-border bg-bg p-3 text-sm">
            First column
          </div>
          <div class="rounded-md border border-border bg-bg p-3 text-sm">
            Second column
          </div>
        </div>
        <p class="text-sm text-muted-fg">
          The grid switches between one and two columns at the breakpoint.
        </p>
      </section>
    </div>
  )
}
