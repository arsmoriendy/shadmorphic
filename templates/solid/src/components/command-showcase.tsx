"use client"

import { createSignal, For } from "solid-js"
import { Button } from "#/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "#/components/ui/command"

const suggestions = [
  { label: "Calendar", value: "calendar" },
  { label: "Search", value: "search" },
  { label: "Settings", value: "settings" },
]

const settings = [
  { label: "Profile", value: "profile" },
  { label: "Billing", value: "billing" },
]

const items = [...suggestions, ...settings]

function CommandPreview() {
  return (
    <Command items={items} class="max-w-sm">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <For each={suggestions}>
            {(item) => (
              <CommandItem item={item}>
                {item.label}
                <CommandShortcut>⌘{item.label.charAt(0)}</CommandShortcut>
              </CommandItem>
            )}
          </For>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <For each={settings}>
            {(item) => <CommandItem item={item}>{item.label}</CommandItem>}
          </For>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

function CommandEmptyPreview() {
  return (
    <Command items={[]} class="max-w-sm">
      <CommandInput placeholder="Search commands..." />
      <CommandList>
        <CommandEmpty>No commands found.</CommandEmpty>
      </CommandList>
    </Command>
  )
}

function CommandDialogDemo() {
  const [open, setOpen] = createSignal(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open command palette</Button>
      <CommandDialog
        open={open()}
        onOpenChange={(details) => setOpen(details.open)}
        portalled={false}
      >
        <Command items={items} onValueChange={() => setOpen(false)}>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <For each={suggestions}>
                {(item) => <CommandItem item={item}>{item.label}</CommandItem>}
              </For>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <For each={settings}>
                {(item) => <CommandItem item={item}>{item.label}</CommandItem>}
              </For>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

export default function CommandShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Command</h2>
        <CommandPreview />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Empty state</h2>
        <CommandEmptyPreview />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Dialog</h2>
        <CommandDialogDemo />
      </section>
    </div>
  )
}
