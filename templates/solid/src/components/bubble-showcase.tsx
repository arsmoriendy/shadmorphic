"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
  bubbleCva,
} from "#/components/ui/bubble"
import { For } from "solid-js"

const aligns = ["start", "end"] as const
const sides = ["top", "bottom"] as const

const variantValues = [
  "default",
  "secondary",
  "muted",
  "tinted",
  "outline",
  "ghost",
  "destructive",
] as const

export default function BubbleShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variant</h2>
        <CvaShowcase
          config={bubbleCva}
          component={(props) => (
            <Bubble {...props}>
              <BubbleContent>Hello</BubbleContent>
            </Bubble>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants and alignment</h2>
        <div class="flex flex-col gap-4">
          <For each={aligns}>
            {(align) => (
              <BubbleGroup
                class="w-full max-w-md rounded-lg border border-border p-3"
              >
                <For each={variantValues}>
                  {(variant) => (
                    <Bubble variant={variant} align={align}>
                      <BubbleContent>
                        {variant}, {align}
                      </BubbleContent>
                    </Bubble>
                  )}
                </For>
              </BubbleGroup>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Reactions</h2>
        <div class="flex flex-wrap gap-6 py-8">
          <For each={sides}>
            {(side) => (
              <For each={aligns}>
                {(align) => (
                  <div class="flex flex-col items-center gap-2">
                    <Bubble variant="secondary" class="mx-4">
                      <BubbleContent>Thanks for the update!</BubbleContent>
                      <BubbleReactions side={side} align={align}>
                        <span aria-hidden="true">👍</span>
                      </BubbleReactions>
                    </Bubble>
                    <code class="bg-muted px-1 text-xs text-muted-fg">
                      {side} / {align}
                    </code>
                  </div>
                )}
              </For>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Interactive content</h2>
        <BubbleGroup>
          <Bubble variant="outline">
            <BubbleContent
              asChild={(props) => (
                <button type="button" {...props()}>
                  Rendered as a button
                </button>
              )}
            />
          </Bubble>
          <Bubble variant="outline">
            <BubbleContent
              asChild={(props) => (
                <a href="#" {...props()}>
                  Rendered as a link
                </a>
              )}
            />
          </Bubble>
        </BubbleGroup>
      </section>
    </div>
  )
}
