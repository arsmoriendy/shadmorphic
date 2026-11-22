"use client"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "#/components/ui/resizable"

const panelClass = "flex items-center justify-center bg-muted p-4 text-sm"

export default function ResizableShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Horizontal</h2>
        <div
          class="h-64 w-full max-w-xl overflow-hidden rounded-lg border
            border-border"
        >
          <ResizablePanelGroup panels={[{ id: "one" }, { id: "two" }]}>
            <ResizablePanel id="one" class={panelClass}>
              One
            </ResizablePanel>
            <ResizableHandle id="one:two" withHandle />
            <ResizablePanel id="two" class={panelClass}>
              Two
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <div
          class="h-64 w-full max-w-xl overflow-hidden rounded-lg border
            border-border"
        >
          <ResizablePanelGroup
            orientation="vertical"
            panels={[{ id: "one" }, { id: "two" }]}
          >
            <ResizablePanel id="one" class={panelClass}>
              One
            </ResizablePanel>
            <ResizableHandle id="one:two" withHandle />
            <ResizablePanel id="two" class={panelClass}>
              Two
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Without handle</h2>
        <div
          class="h-64 w-full max-w-xl overflow-hidden rounded-lg border
            border-border"
        >
          <ResizablePanelGroup panels={[{ id: "one" }, { id: "two" }]}>
            <ResizablePanel id="one" class={panelClass}>
              One
            </ResizablePanel>
            <ResizableHandle id="one:two" />
            <ResizablePanel id="two" class={panelClass}>
              Two
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Three panels</h2>
        <div
          class="h-64 w-full max-w-xl overflow-hidden rounded-lg border
            border-border"
        >
          <ResizablePanelGroup
            panels={[{ id: "one" }, { id: "two" }, { id: "three" }]}
          >
            <ResizablePanel id="one" class={panelClass}>
              One
            </ResizablePanel>
            <ResizableHandle id="one:two" withHandle />
            <ResizablePanel id="two" class={panelClass}>
              Two
            </ResizablePanel>
            <ResizableHandle id="two:three" withHandle />
            <ResizablePanel id="three" class={panelClass}>
              Three
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </section>
    </div>
  )
}
