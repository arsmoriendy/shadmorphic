"use client"

import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Spinner } from "#/components/ui/spinner"

const sizes = ["size-3", "size-4", "size-6", "size-8"]

const colors = ["text-primary", "text-muted-fg"]

export default function SpinnerShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Sizes</h2>
        <table
          class="border-collapse [&_td,&_th]:border [&_td,&_th]:border-border
            [&_td,&_th]:px-2 [&_td,&_th]:py-1"
        >
          <thead>
            <tr>
              <th>Class</th>
              <th>Preview</th>
            </tr>
          </thead>
          <tbody>
            <For each={sizes}>
              {(size) => (
                <tr>
                  <td>
                    <code class="bg-muted px-1 text-xs text-muted-fg">
                      {size}
                    </code>
                  </td>
                  <td>
                    <Spinner class={size} />
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Colors</h2>
        <div class="flex items-center gap-4">
          <For each={colors}>
            {(color) => (
              <div class="flex items-center gap-2">
                <Spinner class={color} />
                <code class="bg-muted px-1 text-xs text-muted-fg">{color}</code>
              </div>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Inline with text</h2>
        <p class="flex items-center gap-2 text-sm">
          <Spinner />
          <span>Loading data...</span>
        </p>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled button</h2>
        <div class="flex items-center gap-2">
          <Button disabled>
            <Spinner />
            Loading
          </Button>
        </div>
      </section>
    </div>
  )
}
