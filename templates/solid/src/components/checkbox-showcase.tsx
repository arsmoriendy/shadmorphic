"use client"

import { For } from "solid-js"
import { Checkbox, type CheckboxProps } from "#/components/ui/checkbox"

const examples: { label: string; props: CheckboxProps }[] = [
  { label: "unchecked", props: {} },
  { label: "checked", props: { defaultChecked: true } },
  { label: "indeterminate", props: { defaultChecked: "indeterminate" } },
  { label: "disabled", props: { disabled: true } },
  { label: "invalid", props: { invalid: true } },
  { label: "invalid checked", props: { invalid: true, defaultChecked: true } },
]

export default function CheckboxShowcase() {
  return (
    <div class="flex flex-col gap-6">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper</h2>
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
                    <Checkbox aria-label={example.label} {...example.props} />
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

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <div class="flex flex-wrap gap-4">
          <Checkbox.Root>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Label</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          <Checkbox.Root defaultChecked>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Checked</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          <Checkbox.Root defaultChecked="indeterminate">
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Indeterminate</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          <Checkbox.Root disabled>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Disabled</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
        </div>
      </section>
    </div>
  )
}
