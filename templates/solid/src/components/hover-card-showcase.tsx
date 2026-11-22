"use client"

import { For } from "solid-js"
import { Avatar, AvatarFallback } from "#/components/ui/avatar"
import { Button } from "#/components/ui/button"
import { HoverCard } from "#/components/ui/hover-card"

const placements = ["top", "right", "bottom", "left"] as const

export default function HoverCardShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Hover to open</h2>
        <HoverCard
          content={
            <div class="flex flex-col gap-1">
              <p class="text-sm font-medium">shadmorphic</p>
              <p class="text-xs text-muted-fg">
                A SolidJS port of the shadcn Nova components.
              </p>
            </div>
          }
          portalled={false}
          positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
          trigger={(triggerProps) => (
            <Button {...triggerProps()} scheme="outline" size="sm">
              Hover me
            </Button>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Placement</h2>
        <div class="flex flex-col gap-20 px-10 py-20">
          <For each={placements}>
            {(placement) => (
              <HoverCard
                content={`Placement: ${placement}`}
                open={true}
                portalled={false}
                positioning={{ placement, offset: { mainAxis: 4 } }}
                trigger={(triggerProps) => (
                  <Button {...triggerProps()} scheme="outline" size="sm">
                    {placement}
                  </Button>
                )}
              />
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Delays</h2>
        <div class="flex flex-wrap gap-8">
          <HoverCard
            content="Uses the default 600ms open delay."
            portalled={false}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Default delay
              </Button>
            )}
          />
          <HoverCard
            closeDelay={0}
            content="Opens and closes without delay."
            openDelay={0}
            portalled={false}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                No delay
              </Button>
            )}
          />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Rich content</h2>
        <div class="flex flex-wrap gap-20 p-10">
          <HoverCard
            content={
              <div class="flex gap-2">
                <Avatar size="sm">
                  <AvatarFallback>SM</AvatarFallback>
                </Avatar>
                <div class="flex flex-col gap-1">
                  <p class="text-sm font-medium">shadmorphic</p>
                  <p class="text-xs text-muted-fg">
                    A SolidJS port of the shadcn Nova components.
                  </p>
                </div>
              </div>
            }
            open={true}
            portalled={false}
            positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                @shadmorphic
              </Button>
            )}
          />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <div class="flex flex-wrap gap-20 p-10">
          <HoverCard.Root
            open={true}
            positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
          >
            <HoverCard.Trigger
              asChild={(triggerProps) => (
                <Button {...triggerProps()} scheme="outline" size="sm">
                  Atomic
                </Button>
              )}
            />
            <HoverCard.Content portalled={false}>
              Composed from the atomic parts.
            </HoverCard.Content>
          </HoverCard.Root>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <div class="flex flex-wrap gap-8">
          <HoverCard
            content="This hover card never opens."
            disabled
            portalled={false}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm" disabled>
                Disabled
              </Button>
            )}
          />
        </div>
      </section>
    </div>
  )
}
