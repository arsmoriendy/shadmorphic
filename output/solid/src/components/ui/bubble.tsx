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
      class={cm("flex min-w-0 flex-col gap-2", lprops.class)}
      {...rprops}
    />
  )
}

export const bubbleCva = defineCvaConfig({
  variants: {
    variant: {
      default: "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-fg [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
      secondary: "*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-fg [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--fg)_5%)]",
      muted: "*:data-[slot=bubble-content]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--fg)_5%)]",
      tinted: "*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] *:data-[slot=bubble-content]:text-fg dark:*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.35_calc(c*0.5)_h)]",
      outline: "*:data-[slot=bubble-content]: *:data-[slot=bubble-content]:bg-bg [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-fg dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-input/30",
      ghost: "border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-fg dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted/50",
      destructive: "*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive dark:*:data-[slot=bubble-content]:bg-destructive/20 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20 dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/30",
    },
  },
  defaultVariants: { variant: "default" },
})

export const bubbleVariants = cva("group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full", bubbleCva)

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
      class={cm("w-fit max-w-full min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-left [button,a]:transition-colors [button,a]:outline-none [button,a]:focus-visible:border-ring [button,a]:focus-visible:ring-3 [button,a]:focus-visible:ring-ring/50", lprops.class)}
      {...rprops}
    />
  )
}

export const bubbleReactionsCva = defineCvaConfig({
  variants: {
    side: {
      top: "top-0 -translate-y-3/4",
      bottom: "bottom-0 translate-y-3/4",
    },
    align: {
      start: "left-3",
      end: "right-3",
    },
  },
  defaultVariants: { side: "bottom", align: "end" },
})

export const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-sm ring-3 ring-card has-[button]:p-0",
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
