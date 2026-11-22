"use client"

import { For } from "solid-js"
import { Switch, type SwitchProps } from "#/components/ui/switch"

const examples: { label: string; props: SwitchProps }[] = [
  { label: "default", props: {} },
  { label: "small", props: { size: "sm" } },
  { label: "checked", props: { defaultChecked: true } },
  { label: "small checked", props: { size: "sm", defaultChecked: true } },
  { label: "disabled", props: { disabled: true } },
  { label: "invalid", props: { invalid: true } },
]

export default function SwitchShowcase() {
  return (
    <div class="flex flex-col gap-6">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">States</h2>
        <table
          class="border-collapse [&_td,&_th]:border [&_td,&_th]:border-border
            [&_td,&_th]:px-2 [&_td,&_th]:py-1"
        >
          <thead>
            <tr>
              <th>State</th>
              <th>Preview</th>
              <th>Props</th>
            </tr>
          </thead>
          <tbody>
            <For each={examples}>
              {(example) => (
                <tr>
                  <td>{example.label}</td>
                  <td>
                    <Switch aria-label={example.label} {...example.props} />
                  </td>
                  <td>
                    <code class="bg-muted px-1 text-xs text-muted-fg">
                      {JSON.stringify(example.props)}
                    </code>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>
    </div>
  )
}
