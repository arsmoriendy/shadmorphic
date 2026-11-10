"use client"

import { For } from "solid-js"
import { Kbd, KbdGroup } from "#/components/ui/kbd"

const keys = ["K", "Esc", "⌘", "↵", "↑"]

export default function KbdShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Keys</h2>
        <div class="flex flex-wrap items-center gap-2">
          <For each={keys}>{(key) => <Kbd>{key}</Kbd>}</For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Group</h2>
        <div class="flex flex-wrap items-center gap-4">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>Shift</Kbd>
            <Kbd>P</Kbd>
          </KbdGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Sequence</h2>
        <div class="flex flex-wrap items-center gap-1">
          <Kbd>⌘</Kbd>
          <span class="text-xs text-muted-fg">then</span>
          <Kbd>K</Kbd>
          <span class="text-xs text-muted-fg">then</span>
          <Kbd>Esc</Kbd>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Tooltip context</h2>
        <div
          data-slot="tooltip-content"
          class="flex w-fit items-center gap-2 rounded-md bg-fg px-2 py-1
            text-xs text-bg"
        >
          <span>Press</span>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
          <span>to search</span>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Button hint</h2>
        <button
          type="button"
          class="inline-flex w-fit items-center gap-2 rounded-md border
            border-border px-2.5 py-1 text-sm"
        >
          <span>Search</span>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </button>
      </section>
    </div>
  )
}
