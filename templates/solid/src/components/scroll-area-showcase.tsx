"use client"

import { For } from "solid-js"
import { ScrollArea, ScrollBar } from "#/components/ui/scroll-area"

const items = Array.from({ length: 20 }, (_, index) => ({
  title: `Item ${index + 1}`,
  description: "A short description of the item.",
}))

const cards = Array.from({ length: 12 }, (_, index) => index + 1)

export default function ScrollAreaShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <ScrollArea class="h-72 w-full max-w-sm rounded-lg border">
          <div class="flex flex-col gap-3 p-4">
            <For each={items}>
              {(item) => (
                <div class="flex flex-col gap-1">
                  <p class="text-sm font-medium">{item.title}</p>
                  <p class="text-sm text-muted-fg">{item.description}</p>
                </div>
              )}
            </For>
          </div>
        </ScrollArea>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Horizontal</h2>
        <ScrollArea.Root class="h-40 w-full max-w-sm rounded-lg border">
          <ScrollArea.Viewport>
            <div class="flex w-max gap-3 p-4">
              <For each={cards}>
                {(card) => (
                  <div
                    class="flex h-24 w-40 shrink-0 items-center justify-center
                      rounded-lg bg-muted text-sm font-medium"
                  >
                    {card}
                  </div>
                )}
              </For>
            </div>
          </ScrollArea.Viewport>
          <ScrollBar orientation="horizontal" />
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </section>
    </div>
  )
}
