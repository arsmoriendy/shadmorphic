"use client"

import { Separator } from "#/components/ui/separator"

export default function SeparatorShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Horizontal</h2>
        <div class="flex w-full flex-col gap-2">
          <p class="text-sm">Above the separator</p>
          <Separator />
          <p class="text-sm">Below the separator</p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <div class="flex h-24 items-stretch gap-4">
          <div class="flex flex-col justify-center">
            <span class="text-sm font-medium">Left</span>
            <span class="text-sm text-muted-fg">Column one</span>
          </div>
          <Separator orientation="vertical" />
          <div class="flex flex-col justify-center">
            <span class="text-sm font-medium">Center</span>
            <span class="text-sm text-muted-fg">Column two</span>
          </div>
          <Separator orientation="vertical" />
          <div class="flex flex-col justify-center">
            <span class="text-sm font-medium">Right</span>
            <span class="text-sm text-muted-fg">Column three</span>
          </div>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Custom color</h2>
        <Separator class="bg-primary" />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">In a panel</h2>
        <div class="w-64 rounded-lg border border-border p-4">
          <div class="text-sm font-medium">Panel title</div>
          <Separator class="my-3" />
          <div class="text-sm text-muted-fg">
            Content below the divider inside a bordered panel.
          </div>
        </div>
      </section>
    </div>
  )
}
