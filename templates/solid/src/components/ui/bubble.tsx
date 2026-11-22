import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export type BubbleGroupProps = ComponentProps<typeof ark.div>

export function BubbleGroup(props: BubbleGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="bubble-group"
      class={cm("<< cm_bubble_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export const bubbleCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_bubble_cva >>",
      secondary: "<< cm_secondary_bubble_cva >>",
      muted: "<< cm_muted_bubble_cva >>",
      tinted: "<< cm_tinted_bubble_cva >>",
      outline: "<< cm_outline_bubble_cva >>",
      ghost: "<< cm_ghost_bubble_cva >>",
      destructive: "<< cm_destructive_bubble_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const bubbleVariants = cva("<< cm_bubble_cva >>", bubbleCva)

export type BubbleVariants = VariantProps<typeof bubbleVariants>

export type BubbleProps = ComponentProps<typeof ark.div> &
  BubbleVariants & {
    align?: "start" | "end"
  }

export function Bubble(props: BubbleProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant", "align"])

  return (
    <ark.div
      data-slot="bubble"
      data-variant={lprops.variant ?? "default"}
      data-align={lprops.align ?? "start"}
      class={cm(bubbleVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type BubbleContentProps = ComponentProps<typeof ark.div>

export function BubbleContent(props: BubbleContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="bubble-content"
      class={cm("<< cm_bubble_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export const bubbleReactionsCva = defineCvaConfig({
  variants: {
    side: {
      top: "<< cm_top_bubble_reactions_cva >>",
      bottom: "<< cm_bottom_bubble_reactions_cva >>",
    },
    align: {
      start: "<< cm_start_bubble_reactions_cva >>",
      end: "<< cm_end_bubble_reactions_cva >>",
    },
  },
  defaultVariants: { side: "bottom", align: "end" },
})

export const bubbleReactionsVariants = cva(
  "<< cm_bubble_reactions_cva >>",
  bubbleReactionsCva
)

export type BubbleReactionsVariants = VariantProps<
  typeof bubbleReactionsVariants
>

export type BubbleReactionsProps = ComponentProps<typeof ark.div> &
  BubbleReactionsVariants

export function BubbleReactions(props: BubbleReactionsProps) {
  const [lprops, rprops] = splitProps(props, ["class", "side", "align"])

  return (
    <ark.div
      data-slot="bubble-reactions"
      data-side={lprops.side ?? "bottom"}
      data-align={lprops.align ?? "end"}
      class={cm(
        bubbleReactionsVariants({
          side: lprops.side,
          align: lprops.align,
        }),
        lprops.class
      )}
      {...rprops}
    />
  )
}
