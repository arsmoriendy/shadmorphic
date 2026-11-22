"use client"

import { createSignal } from "solid-js"
import { Button } from "#/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "#/components/ui/collapsible"

export default function CollapsibleShowcase() {
  const [open, setOpen] = createSignal(false)

  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Closed</h2>
        <Collapsible class="w-72">
          <CollapsibleTrigger
            asChild={(triggerProps) => (
              <Button
                {...triggerProps()}
                scheme="outline"
                class="group w-full justify-between"
              >
                Toggle
                <ChevronDownIcon />
              </Button>
            )}
          />
          <CollapsibleContent
            class="mt-2 rounded-md border border-border p-4 text-sm"
          >
            This content is hidden when closed.
          </CollapsibleContent>
        </Collapsible>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Open</h2>
        <Collapsible defaultOpen class="w-72">
          <CollapsibleTrigger
            asChild={(triggerProps) => (
              <Button
                {...triggerProps()}
                scheme="outline"
                class="group w-full justify-between"
              >
                Toggle
                <ChevronDownIcon />
              </Button>
            )}
          />
          <CollapsibleContent
            class="mt-2 rounded-md border border-border p-4 text-sm"
          >
            This content is visible when open.
          </CollapsibleContent>
        </Collapsible>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Controlled</h2>
        <Collapsible
          open={open()}
          onOpenChange={(details) => setOpen(details.open)}
          class="w-72"
        >
          <CollapsibleTrigger
            asChild={(triggerProps) => (
              <Button
                {...triggerProps()}
                scheme="outline"
                class="group w-full justify-between"
              >
                {open() ? "Close" : "Open"}
                <ChevronDownIcon />
              </Button>
            )}
          />
          <CollapsibleContent
            class="mt-2 rounded-md border border-border p-4 text-sm"
          >
            Controlled content.
          </CollapsibleContent>
        </Collapsible>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Composed</h2>
        <Collapsible class="w-72">
          <CollapsibleTrigger
            asChild={(triggerProps) => (
              <Button
                {...triggerProps()}
                scheme="outline"
                class="group w-full justify-between"
              >
                Composed parts
                <ChevronDownIcon />
              </Button>
            )}
          />
          <CollapsibleContent
            class="mt-2 rounded-md border border-border p-4 text-sm"
          >
            Composed from Collapsible, CollapsibleTrigger, and
            CollapsibleContent.
          </CollapsibleContent>
        </Collapsible>
      </section>
    </div>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="size-4 transition-transform group-data-[state=open]:rotate-180"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
