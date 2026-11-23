"use client"

import { For } from "solid-js"
import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group"

const sizes = ["sm", "default", "lg"] as const

const formats = [
  { value: "bold", label: "Bold" },
  { value: "italic", label: "Italic" },
  { value: "underline", label: "Underline" },
] as const

function FormatItems(props: { disabledValue?: string }) {
  return (
    <For each={formats}>
      {(format) => (
        <ToggleGroupItem
          value={format.value}
          disabled={props.disabledValue === format.value}
        >
          {format.label}
        </ToggleGroupItem>
      )}
    </For>
  )
}

export default function ToggleGroupShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Single selection</h2>
        <ToggleGroup defaultValue={["bold"]} aria-label="Text formatting">
          <ToggleGroupItem value="bold">
            <BoldIcon />
            Bold
          </ToggleGroupItem>
          <ToggleGroupItem value="italic">
            <ItalicIcon />
            Italic
          </ToggleGroupItem>
          <ToggleGroupItem value="underline">
            <UnderlineIcon />
            Underline
          </ToggleGroupItem>
        </ToggleGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Multiple selection</h2>
        <ToggleGroup
          multiple
          defaultValue={["bold", "italic"]}
          aria-label="Text formatting"
        >
          <FormatItems />
        </ToggleGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants and sizes</h2>
        <div class="flex flex-col gap-4">
          <For each={sizes}>
            {(size) => (
              <div class="flex flex-wrap items-center gap-4">
                <span class="w-14 text-xs text-muted-fg">{size}</span>
                <ToggleGroup size={size} aria-label={`Default ${size}`}>
                  <FormatItems />
                </ToggleGroup>
                <ToggleGroup
                  variant="outline"
                  size={size}
                  aria-label={`Outline ${size}`}
                >
                  <FormatItems />
                </ToggleGroup>
              </div>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Joined and vertical</h2>
        <div class="flex flex-wrap items-start gap-6">
          <ToggleGroup
            spacing={0}
            variant="outline"
            defaultValue={["bold"]}
            aria-label="Joined"
          >
            <FormatItems />
          </ToggleGroup>
          <ToggleGroup
            spacing={0}
            variant="outline"
            orientation="vertical"
            defaultValue={["bold"]}
            aria-label="Vertical"
          >
            <FormatItems />
          </ToggleGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <div class="flex flex-wrap items-center gap-4">
          <ToggleGroup
            disabled
            defaultValue={["bold"]}
            aria-label="Disabled group"
          >
            <FormatItems />
          </ToggleGroup>
          <ToggleGroup defaultValue={["bold"]} aria-label="Disabled item">
            <FormatItems disabledValue="italic" />
          </ToggleGroup>
        </div>
      </section>
    </div>
  )
}

function BoldIcon() {
  return (
    <svg
      data-icon="inline-start"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M6 12h9a4 4 0 0 1 0 8H6z" />
      <path d="M6 4h8a4 4 0 0 1 0 8H6z" />
    </svg>
  )
}

function ItalicIcon() {
  return (
    <svg
      data-icon="inline-start"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <line x1="19" x2="10" y1="4" y2="4" />
      <line x1="14" x2="5" y1="20" y2="20" />
      <line x1="15" x2="9" y1="4" y2="20" />
    </svg>
  )
}

function UnderlineIcon() {
  return (
    <svg
      data-icon="inline-start"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4v6a6 6 0 0 0 12 0V4" />
      <line x1="4" x2="20" y1="20" y2="20" />
    </svg>
  )
}
