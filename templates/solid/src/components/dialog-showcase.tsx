"use client"

import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Dialog } from "#/components/ui/dialog"

const paragraphs = Array.from(
  { length: 12 },
  (_, index) =>
    `Paragraph ${index + 1}. The quick brown fox jumps over the lazy dog ` +
    "while the dialog keeps its body scrollable."
)

export default function DialogShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper</h2>
        <Dialog
          portalled={false}
          trigger={(props) => <Button {...props()}>Open dialog</Button>}
          title="Edit profile"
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
          <p class="text-sm text-muted-fg">
            Click the trigger to open the dialog.
          </p>
        </Dialog>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper without footer</h2>
        <Dialog
          portalled={false}
          trigger={(props) => <Button {...props()}>Open dialog</Button>}
          title="Share this document"
          description="Anyone with the link can view this document."
        >
          <p class="text-sm text-muted-fg">
            The wrapper renders a header from the title and description.
          </p>
        </Dialog>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Without close button</h2>
        <Dialog
          portalled={false}
          showCloseButton={false}
          trigger={(props) => <Button {...props()}>Open dialog</Button>}
          title="Delete account"
          description="This action cannot be undone."
          footer={<Button scheme="destructive">Delete account</Button>}
        >
          <p class="text-sm text-muted-fg">
            Escape or the overlay still dismisses the dialog.
          </p>
        </Dialog>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Long body with scroll</h2>
        <Dialog.Root>
          <Dialog.Trigger
            asChild={(props) => (
              <Button {...props()}>Open scrollable dialog</Button>
            )}
          />
          <Dialog.Content
            portalled={false}
            class="max-h-[80vh] overflow-y-auto"
          >
            <Dialog.Header>
              <Dialog.Title>Terms of service</Dialog.Title>
              <Dialog.Description>
                Review the terms before continuing.
              </Dialog.Description>
            </Dialog.Header>
            <For each={paragraphs}>
              {(paragraph) => (
                <p class="text-sm text-muted-fg">{paragraph}</p>
              )}
            </For>
          </Dialog.Content>
        </Dialog.Root>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Atomic composition</h2>
        <Dialog.Root>
          <Dialog.Trigger
            asChild={(props) => <Button {...props()}>Open composed</Button>}
          />
          <Dialog.Portal portalled={false}>
            <Dialog.Overlay />
            <Dialog.Positioner>
              <Dialog.Popup>
                <Dialog.Header>
                  <Dialog.Title>Share this document</Dialog.Title>
                  <Dialog.Description>
                    Anyone with the link can view this document.
                  </Dialog.Description>
                </Dialog.Header>
                <p class="text-sm text-muted-fg">
                  The popup is a raw Ark content element without the bundled
                  close button.
                </p>
                <Dialog.Footer>
                  <Dialog.Close
                    asChild={(props) => (
                      <Button {...props()} scheme="outline">
                        Cancel
                      </Button>
                    )}
                  />
                  <Button>Copy link</Button>
                </Dialog.Footer>
              </Dialog.Popup>
            </Dialog.Positioner>
          </Dialog.Portal>
        </Dialog.Root>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Footer close button</h2>
        <Dialog.Root>
          <Dialog.Trigger
            asChild={(props) => (
              <Button {...props()}>Open dialog with footer close</Button>
            )}
          />
          <Dialog.Content portalled={false}>
            <Dialog.Header>
              <Dialog.Title>Save changes</Dialog.Title>
              <Dialog.Description>
                The footer close button is built from an outline button.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Footer showCloseButton>
              <Button>Save changes</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Root>
      </section>
    </div>
  )
}
