"use client"

import { For } from "solid-js"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "#/components/ui/progress"

const values = [0, 25, 50, 100]

export default function ProgressShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Values</h2>
        <table
          class="w-full border-collapse [&_td,&_th]:border
            [&_td,&_th]:border-border [&_td,&_th]:px-2 [&_td,&_th]:py-1"
        >
          <thead>
            <tr>
              <th class="text-left">Value</th>
              <th class="text-left">Preview</th>
            </tr>
          </thead>
          <tbody>
            <For each={values}>
              {(value) => (
                <tr>
                  <td>
                    <code>{value}</code>
                  </td>
                  <td>
                    <Progress value={value} />
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Label and value</h2>
        <Progress value={42}>
          <ProgressLabel>Usage</ProgressLabel>
          <ProgressValue />
        </Progress>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Indeterminate</h2>
        <Progress value={null}>
          <ProgressLabel>Loading</ProgressLabel>
        </Progress>
        <p class="text-xs text-muted-fg">
          Ark leaves the range width unset when value is null, so only the track
          is visible.
        </p>
      </section>
    </div>
  )
}
