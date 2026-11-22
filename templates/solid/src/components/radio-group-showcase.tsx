"use client"

import { For } from "solid-js"
import { RadioGroup, RadioGroupItem } from "#/components/ui/radio-group"

const options = [
  { label: "Comfortable", value: "comfortable" },
  { label: "Compact", value: "compact" },
  { label: "Spacious", value: "spacious", disabled: true },
]

export default function RadioGroupShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Default</h2>
        <RadioGroup defaultValue="comfortable">
          <For each={options}>
            {(option) => (
              <RadioGroupItem value={option.value} disabled={option.disabled}>
                {option.label}
              </RadioGroupItem>
            )}
          </For>
        </RadioGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Invalid</h2>
        <RadioGroup invalid>
          <For each={options}>
            {(option) => (
              <RadioGroupItem value={option.value} disabled={option.disabled}>
                {option.label}
              </RadioGroupItem>
            )}
          </For>
        </RadioGroup>
        <p class="text-sm text-destructive">Please choose an option.</p>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <RadioGroup defaultValue="composed">
          <RadioGroupItem.Root value="composed">
            <RadioGroupItem.Control>
              <RadioGroupItem.Indicator />
            </RadioGroupItem.Control>
            <RadioGroupItem.Text>Composed</RadioGroupItem.Text>
            <RadioGroupItem.HiddenInput />
          </RadioGroupItem.Root>
          <RadioGroupItem.Root value="item">
            <RadioGroupItem.Control>
              <RadioGroupItem.Indicator />
            </RadioGroupItem.Control>
            <RadioGroupItem.Text>Something else</RadioGroupItem.Text>
            <RadioGroupItem.HiddenInput />
          </RadioGroupItem.Root>
          <RadioGroupItem.Root value="composed">
            <RadioGroupItem.Control>
              <RadioGroupItem.Indicator />
            </RadioGroupItem.Control>
            <RadioGroupItem.Text>Also composed</RadioGroupItem.Text>
            <RadioGroupItem.HiddenInput />
          </RadioGroupItem.Root>
        </RadioGroup>
      </section>
    </div>
  )
}
