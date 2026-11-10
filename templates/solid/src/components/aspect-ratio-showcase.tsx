"use client"

import { For } from "solid-js"
import { AspectRatio } from "#/components/ui/aspect-ratio"

const ratios = [
  { label: "16 / 9", ratio: 16 / 9 },
  { label: "1 / 1", ratio: 1 },
  { label: "4 / 3", ratio: 4 / 3 },
  { label: "21 / 9", ratio: 21 / 9 },
]

export default function AspectRatioShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Ratios</h2>
        <table
          class="border-collapse [&_td,&_th]:border [&_td,&_th]:border-border
            [&_td,&_th]:px-2 [&_td,&_th]:py-1"
        >
          <thead>
            <tr>
              <th>Ratio</th>
              <th>Preview</th>
            </tr>
          </thead>
          <tbody>
            <For each={ratios}>
              {(item) => (
                <tr>
                  <td>{item.label}</td>
                  <td>
                    <div class="w-64">
                      <AspectRatio ratio={item.ratio}>
                        <div
                          class="flex size-full items-center justify-center
                            rounded-lg bg-primary text-sm text-primary-fg"
                        >
                          {item.label}
                        </div>
                      </AspectRatio>
                    </div>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Card media</h2>
        <div class="w-72 overflow-hidden rounded-lg border border-border">
          <AspectRatio ratio={16 / 9}>
            <div
              class="flex size-full items-center justify-center bg-muted text-xs
                text-muted-fg"
            >
              Media
            </div>
          </AspectRatio>
          <div class="flex flex-col gap-1 p-3">
            <h3 class="text-sm font-medium">Card title</h3>
            <p class="text-xs text-muted-fg">
              A media block sized by its aspect ratio.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
