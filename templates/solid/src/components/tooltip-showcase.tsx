"use client"

import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Kbd } from "#/components/ui/kbd"
import { Tooltip } from "#/components/ui/tooltip"

const sides = ["top", "right", "bottom", "left"] as const

const alignments = [
  { label: "start", placement: "bottom-start" },
  { label: "center", placement: "bottom" },
  { label: "end", placement: "bottom-end" },
] as const

const longContent =
  "Tooltips work best with short labels, but longer descriptions wrap " +
  "inside a max width of 20rem."

export default function TooltipShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section>
        <h2 class="text-sm font-medium">Hover to open by default</h2>
        <Tooltip
          content={`Content`}
          portalled={false}
          positioning={{ placement: "top", offset: { mainAxis: 4 } }}
          trigger={(triggerProps) => (
            <Button {...triggerProps()} scheme="outline" size="sm">
              Hover
            </Button>
          )}
        />
      </section>

      <section class="flex flex-col gap-8">
        <h2 class="text-sm font-medium">Side</h2>
        <div class="grid grid-cols-2 justify-items-start gap-8">
          <For each={sides}>
            {(side) => (
              <Tooltip
                content={`Tooltip on ${side}`}
                portalled={false}
                positioning={{ placement: side, offset: { mainAxis: 4 } }}
                open={true}
                trigger={(triggerProps) => (
                  <Button {...triggerProps()} scheme="outline" size="sm">
                    {side}
                  </Button>
                )}
              />
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-8">
        <h2 class="text-sm font-medium">Align</h2>
        <div class="flex flex-wrap gap-20 p-10">
          <For each={alignments}>
            {(alignment) => (
              <Tooltip
                content={`align: ${alignment.label}`}
                portalled={false}
                positioning={{
                  placement: alignment.placement,
                  offset: { mainAxis: 4 },
                }}
                open={true}
                trigger={(triggerProps) => (
                  <Button {...triggerProps()} scheme="outline" size="sm">
                    {alignment.label}
                  </Button>
                )}
              />
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-8">
        <h2 class="text-sm font-medium">Content</h2>
        <div class="flex flex-wrap gap-8 p-10">
          <Tooltip
            content={
              <>
                <span>Save</span>
                <Kbd>⌘S</Kbd>
              </>
            }
            open={true}
            portalled={false}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Save
              </Button>
            )}
          />
          <Tooltip
            content="Search"
            open={true}
            portalled={false}
            trigger={(triggerProps) => (
              <Button
                {...triggerProps()}
                scheme="outline"
                size="icon-sm"
                aria-label="Search"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </Button>
            )}
          />
          <Tooltip
            content="No arrow"
            showArrow={false}
            open={true}
            portalled={false}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                No arrow
              </Button>
            )}
          />
        </div>
      </section>

      <section class="flex flex-col gap-8">
        <h2 class="text-sm font-medium">Long content</h2>
        <div class="flex flex-wrap gap-8 p-10">
          <Tooltip
            content={longContent}
            portalled={false}
            positioning={{ placement: "bottom", offset: { mainAxis: 4 } }}
            open={true}
            trigger={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Long text
              </Button>
            )}
          />
        </div>
      </section>

      <section class="flex flex-col gap-8">
        <h2 class="text-sm font-medium">Disabled</h2>
        <div class="flex flex-wrap gap-8 p-10">
          <Tooltip
            content="This tooltip never opens"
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

      <section class="flex flex-col gap-8">
        <h2 class="text-sm font-medium">Parts</h2>
        <div class="flex flex-wrap gap-8 p-10">
          <Tooltip.Root
            open={true}
            positioning={{ placement: "right", offset: { mainAxis: 4 } }}
          >
            <Tooltip.Trigger
              asChild={(triggerProps) => (
                <Button scheme="outline" size="sm" {...triggerProps()}>
                  Atomic
                </Button>
              )}
            />
            <Tooltip.Content portalled={false}>Atomic tooltip</Tooltip.Content>
          </Tooltip.Root>
        </div>
      </section>
    </div>
  )
}
