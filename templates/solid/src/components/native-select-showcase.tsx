"use client"

import { For } from "solid-js"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  type NativeSelectProps,
} from "#/components/ui/native-select"

const states: { label: string; props: NativeSelectProps }[] = [
  { label: "default", props: { "aria-label": "Default select" } },
  { label: "small", props: { "aria-label": "Small select", size: "sm" } },
  {
    label: "disabled",
    props: { "aria-label": "Disabled select", disabled: true },
  },
  {
    label: "invalid",
    props: { "aria-label": "Invalid select", invalid: true },
  },
]

function FruitOptions() {
  return (
    <>
      <NativeSelectOption value="">Select a fruit</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="orange">Orange</NativeSelectOption>
    </>
  )
}

export default function NativeSelectShowcase() {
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
                    <NativeSelect class="w-48" {...state.props}>
                      <FruitOptions />
                    </NativeSelect>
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
        <h2 class="text-sm font-medium">Grouped options</h2>
        <NativeSelect aria-label="Grouped options" class="w-56">
          <NativeSelectOptGroup label="Fruits">
            <NativeSelectOption value="apple">Apple</NativeSelectOption>
            <NativeSelectOption value="banana">Banana</NativeSelectOption>
            <NativeSelectOption value="orange">Orange</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Vegetables">
            <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
            <NativeSelectOption value="potato">Potato</NativeSelectOption>
            <NativeSelectOption value="spinach">Spinach</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </section>
    </div>
  )
}
