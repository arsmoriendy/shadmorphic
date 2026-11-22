"use client"

import { createSignal } from "solid-js"
import { Button } from "#/components/ui/button"
import type { Direction } from "#/components/ui/direction"
import { DirectionProvider, useDirection } from "#/components/ui/direction"

function DirectionPreview() {
  const direction = useDirection()

  return (
    <div dir={direction()} class="rounded-lg border border-border bg-bg p-4">
      <div class="flex items-center justify-between gap-4">
        <span class="text-sm font-medium">Start</span>
        <span class="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-fg">
          {direction()}
        </span>
        <span class="text-sm font-medium">End</span>
      </div>
      <div class="mt-3 flex items-center gap-2">
        <div class="h-2 flex-1 rounded-full bg-primary" />
        <div class="h-2 w-12 rounded-full bg-muted" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="size-4"
          classList={{ "rotate-180": direction() === "rtl" }}
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </div>
      <p class="mt-3 text-sm text-muted-fg">
        This paragraph follows the current direction. Start and end swap when
        the direction changes.
      </p>
    </div>
  )
}

export default function DirectionShowcase() {
  const [direction, setDirection] = createSignal<Direction>("ltr")

  const toggleDirection = () =>
    setDirection((current) => (current === "ltr" ? "rtl" : "ltr"))

  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Left-to-right</h2>
        <DirectionProvider direction="ltr" locale="en-US">
          <DirectionPreview />
        </DirectionProvider>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Right-to-left</h2>
        <DirectionProvider dir="rtl" locale="ar">
          <DirectionPreview />
        </DirectionProvider>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Toggle</h2>
        <DirectionProvider direction={direction()}>
          <div class="flex flex-col gap-3">
            <Button
              scheme="outline"
              size="sm"
              class="w-fit"
              onClick={toggleDirection}
            >
              Switch to {direction() === "ltr" ? "RTL" : "LTR"}
            </Button>
            <DirectionPreview />
          </div>
        </DirectionProvider>
      </section>
    </div>
  )
}
