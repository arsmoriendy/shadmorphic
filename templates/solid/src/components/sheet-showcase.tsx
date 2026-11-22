"use client"

import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Sheet } from "#/components/ui/sheet"

const sides = ["top", "right", "bottom", "left"] as const

const paragraphs = Array.from(
  { length: 12 },
  (_, index) =>
    `Paragraph ${index + 1}. The quick brown fox jumps over the lazy dog ` +
    "while the sheet keeps its body scrollable."
)

export default function SheetShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper</h2>
        <div class="flex flex-wrap gap-2">
          <For each={sides}>
            {(side) => (
              <Sheet
                portalled={false}
                side={side}
                trigger={(props) => (
                  <Button {...props()} scheme="outline">
                    Open {side}
                  </Button>
                )}
                title={`Edit profile (${side})`}
                description={
                  "Make changes to your profile here. Click save when " +
                  "you are done."
                }
                footer={
                  <>
                    <Button scheme="outline">Cancel</Button>
                    <Button>Save changes</Button>
                  </>
                }
              >
                <p class="px-4 text-sm text-muted-fg">
                  The sheet slides in from the {side} edge.
                </p>
              </Sheet>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Without close button</h2>
        <Sheet
          portalled={false}
          showCloseButton={false}
          trigger={(props) => (
            <Button {...props()} scheme="outline">
              Open sheet
            </Button>
          )}
          title="Delete account"
          description="This action cannot be undone."
          footer={<Button scheme="destructive">Delete account</Button>}
        >
          <p class="px-4 text-sm text-muted-fg">
            Escape or the overlay still dismisses the sheet.
          </p>
        </Sheet>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <Sheet.Root>
          <Sheet.Trigger
            asChild={(props) => (
              <Button {...props()} scheme="outline">
                Open composed
              </Button>
            )}
          />
          <Sheet.Content portalled={false} side="right">
            <Sheet.Header>
              <Sheet.Title>Share this document</Sheet.Title>
              <Sheet.Description>
                Anyone with the link can view this document.
              </Sheet.Description>
            </Sheet.Header>
            <p class="px-4 text-sm text-muted-fg">
              Compose the parts directly when you need full control over the
              content.
            </p>
            <Sheet.Footer>
              <Sheet.Close
                asChild={(props) => (
                  <Button {...props()} scheme="outline">
                    Cancel
                  </Button>
                )}
              />
              <Button>Copy link</Button>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet.Root>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Long body with scroll</h2>
        <Sheet.Root>
          <Sheet.Trigger
            asChild={(props) => (
              <Button {...props()} scheme="outline">
                Open scrollable sheet
              </Button>
            )}
          />
          <Sheet.Content portalled={false} class="overflow-y-auto">
            <Sheet.Header>
              <Sheet.Title>Terms of service</Sheet.Title>
              <Sheet.Description>
                Review the terms before continuing.
              </Sheet.Description>
            </Sheet.Header>
            <div class="flex flex-col gap-4 px-4">
              <For each={paragraphs}>
                {(paragraph) => (
                  <p class="text-sm text-muted-fg">{paragraph}</p>
                )}
              </For>
            </div>
          </Sheet.Content>
        </Sheet.Root>
      </section>
    </div>
  )
}
