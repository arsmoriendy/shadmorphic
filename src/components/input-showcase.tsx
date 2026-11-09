"use client"

import { For } from "solid-js"
import { Input, type InputProps } from "#/components/ui/input"

const states: { label: string; props: InputProps }[] = [
  { label: "default", props: { placeholder: "Enter text" } },
  { label: "filled", props: { defaultValue: "Hello" } },
  { label: "disabled", props: { placeholder: "Disabled", disabled: true } },
  { label: "invalid", props: { placeholder: "Invalid", invalid: true } },
  { label: "file", props: { type: "file" } },
]

export default function InputShowcase() {
  return (
    <div class="flex flex-col gap-8">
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
            <For each={states}>
              {(state) => (
                <tr>
                  <td>{state.label}</td>
                  <td>
                    <div class="w-64">
                      <Input aria-label={state.label} {...state.props} />
                    </div>
                  </td>
                  <td>
                    <code class="bg-muted px-1 text-xs text-muted-fg">
                      {JSON.stringify(state.props)}
                    </code>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Types</h2>
        <div class="flex w-64 flex-col gap-2">
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <Input type="search" placeholder="Search" />
          <Input type="number" placeholder="Number" />
        </div>
      </section>
    </div>
  )
}
