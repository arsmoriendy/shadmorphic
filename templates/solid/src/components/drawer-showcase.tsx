"use client"

import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Drawer } from "#/components/ui/drawer"

const directions = [
  { label: "Bottom", value: "down" },
  { label: "Top", value: "up" },
  { label: "Start", value: "start" },
  { label: "End", value: "end" },
] as const

export default function DrawerShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper</h2>
        <Drawer
          portalled={false}
          trigger={(props) => <Button {...props()}>Open drawer</Button>}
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
          <p class="px-4 py-4 text-sm text-muted-fg">
            Click the trigger to open the drawer from the bottom edge.
          </p>
        </Drawer>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Swipe handle</h2>
        <Drawer
          portalled={false}
          showSwipeHandle
          trigger={(props) => (
            <Button {...props()} scheme="outline">
              Open with handle
            </Button>
          )}
          title="Swipe handle"
          description="Drag the handle to dismiss the drawer."
        >
          <p class="px-4 py-4 text-sm text-muted-fg">
            The handle renders above the drawer body and is hidden for non-modal
            drawers.
          </p>
        </Drawer>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Directions</h2>
        <div class="flex flex-wrap gap-2">
          <For each={directions}>
            {(direction) => (
              <Drawer
                portalled={false}
                swipeDirection={direction.value}
                trigger={(props) => (
                  <Button {...props()} scheme="outline" size="sm">
                    {direction.label}
                  </Button>
                )}
                title={`${direction.label} drawer`}
                description={`This drawer opens from the ${direction.label.toLowerCase()} edge.`}
              >
                <p class="px-4 py-4 text-sm text-muted-fg">
                  Use the handle or the overlay to close the drawer.
                </p>
              </Drawer>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <Drawer.Root>
          <Drawer.Trigger
            asChild={(props) => <Button {...props()}>Open composed</Button>}
          />
          <Drawer.Content portalled={false}>
            <Drawer.Header>
              <Drawer.Title>Share this document</Drawer.Title>
              <Drawer.Description>
                Anyone with the link can view this document.
              </Drawer.Description>
            </Drawer.Header>
            <p class="px-4 py-4 text-sm text-muted-fg">
              Compose the parts directly when you need full control over the
              content.
            </p>
            <Drawer.Footer>
              <Drawer.Close
                asChild={(props) => (
                  <Button {...props()} scheme="outline">
                    Cancel
                  </Button>
                )}
              />
              <Button>Copy link</Button>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer.Root>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts with swipe handle</h2>
        <Drawer.Root>
          <Drawer.Trigger
            asChild={(props) => (
              <Button {...props()} scheme="outline">
                Open composed with handle
              </Button>
            )}
          />
          <Drawer.Content portalled={false} showSwipeHandle>
            <Drawer.Header>
              <Drawer.Title>Notifications</Drawer.Title>
              <Drawer.Description>
                You have three unread notifications.
              </Drawer.Description>
            </Drawer.Header>
            <p class="px-4 py-4 text-sm text-muted-fg">
              The handle is part of the popup, so the body stays scrollable.
            </p>
            <Drawer.Footer>
              <Drawer.Close
                asChild={(props) => (
                  <Button {...props()} scheme="outline">
                    Dismiss
                  </Button>
                )}
              />
              <Button>View all</Button>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer.Root>
      </section>
    </div>
  )
}
