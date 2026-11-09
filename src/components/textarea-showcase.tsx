"use client"

import { For } from "solid-js"
import { Textarea, type TextareaProps } from "#/components/ui/textarea"

const states: { label: string; props: TextareaProps }[] = [
  { label: "default", props: { placeholder: "Enter text" } },
  { label: "filled", props: { defaultValue: "Hello" } },
  { label: "disabled", props: { placeholder: "Disabled", disabled: true } },
  { label: "invalid", props: { placeholder: "Invalid", invalid: true } },
  { label: "rows", props: { placeholder: "Five rows", rows: 5 } },
  {
    label: "resize-none",
    props: { placeholder: "No resize", class: "resize-none" },
  },
]

export default function TextareaShowcase() {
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
                      <Textarea aria-label={state.label} {...state.props} />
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
        <h2 class="text-sm font-medium">With label and description</h2>
        <div class="flex w-64 flex-col gap-1.5">
          <label for="textarea-bio" class="text-sm font-medium">
            Bio
          </label>
          <Textarea id="textarea-bio" placeholder="Tell us about yourself" />
          <p class="text-xs text-muted-fg">
            This will be displayed on your profile.
          </p>
        </div>
      </section>
    </div>
  )
}
