"use client"

import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Popover } from "#/components/ui/popover"

const placements = ["top", "right", "bottom", "left"] as const

export default function PopoverShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper</h2>
        <Popover
          portalled={false}
          positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
          trigger={(props) => (
            <Button {...props()} scheme="outline">
              Open popover
            </Button>
          )}
          title="Dimensions"
          description="Set the dimensions for the layer."
        >
          <p class="text-sm text-muted-fg">
            The wrapper renders a header from the title and description.
          </p>
        </Popover>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Open wrapper</h2>
        <Popover
          open={true}
          portalled={false}
          positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
          trigger={(props) => (
            <Button {...props()} scheme="outline">
              Preview
            </Button>
          )}
          title="Notifications"
          description="Choose what to be notified about."
        >
          <p class="text-sm text-muted-fg">
            This popover is open so the content is visible inline.
          </p>
        </Popover>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Placement</h2>
        <div class="flex flex-wrap gap-32 p-10">
          <For each={placements}>
            {(placement) => (
              <Popover
                open={true}
                portalled={false}
                positioning={{ placement, offset: { mainAxis: 4 } }}
                trigger={(props) => (
                  <Button {...props()} scheme="outline" size="sm">
                    {placement}
                  </Button>
                )}
                title={placement}
              >
                <p class="text-sm text-muted-fg">
                  Positioned on the {placement}.
                </p>
              </Popover>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Without header</h2>
        <Popover
          open={true}
          portalled={false}
          positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
          trigger={(props) => (
            <Button {...props()} scheme="outline">
              No header
            </Button>
          )}
        >
          <p class="text-sm text-muted-fg">
            Omit the title and description to render only the content.
          </p>
        </Popover>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <div class="flex flex-wrap gap-32 p-10">
          <Popover.Root
            open={true}
            positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
          >
            <Popover.Trigger
              asChild={(props) => (
                <Button {...props()} scheme="outline">
                  Atomic
                </Button>
              )}
            />
            <Popover.Content portalled={false}>
              <Popover.Header>
                <Popover.Title>Composed popover</Popover.Title>
                <Popover.Description>
                  Compose the parts directly for full control.
                </Popover.Description>
              </Popover.Header>
              <p class="text-sm text-muted-fg">
                Content renders below the header.
              </p>
            </Popover.Content>
          </Popover.Root>
        </div>
      </section>
    </div>
  )
}
