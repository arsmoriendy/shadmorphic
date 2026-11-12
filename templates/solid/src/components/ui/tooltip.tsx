import {
  ark,
  Tooltip as TooltipPrimitive,
  useTooltipContext,
} from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import {
  ComponentProps,
  createEffect,
  JSX,
  Show,
  splitProps,
  untrack,
} from "solid-js"
import { Portal } from "solid-js/web"
import { cm } from "#/utils/cm"

export const tooltipPositionerVariants = cva("<< cm_tooltip_positioner_cva >>")

export const tooltipContentVariants = cva("<< cm_tooltip_content_cva >>")

export const tooltipArrowVariants = cva("<< cm_tooltip_arrow_cva >>")

export const tooltipArrowTipVariants = cva("<< cm_tooltip_arrow_tip_cva >>")

export type TooltipSide = "top" | "right" | "bottom" | "left"

export type TooltipAlign = "start" | "center" | "end"

export type TooltipProviderProps = {
  children?: JSX.Element
  /**
   * Kept for shadcn API parity. Ark UI applies delays per root through
   * `openDelay`/`closeDelay` instead.
   */
  delay?: number
}

export function TooltipProvider(props: TooltipProviderProps) {
  const [lprops] = splitProps(props, ["children"])

  return (
    <ark.div data-slot="tooltip-provider" class="contents">
      {lprops.children}
    </ark.div>
  )
}

export type TooltipRootProps = ComponentProps<typeof TooltipPrimitive.Root>

export function TooltipRoot(props: TooltipRootProps) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

export type TooltipRootProviderProps = ComponentProps<
  typeof TooltipPrimitive.RootProvider
>

export function TooltipRootProvider(props: TooltipRootProviderProps) {
  return <TooltipPrimitive.RootProvider data-slot="tooltip" {...props} />
}

export type TooltipTriggerProps = ComponentProps<
  typeof TooltipPrimitive.Trigger
>

export function TooltipTrigger(props: TooltipTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      class={lprops.class}
      {...rprops}
    />
  )
}

export type TooltipPositionerProps = ComponentProps<
  typeof TooltipPrimitive.Positioner
>

export function TooltipPositioner(props: TooltipPositionerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TooltipPrimitive.Positioner
      data-slot="tooltip-positioner"
      class={cm(tooltipPositionerVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TooltipPopupProps = ComponentProps<typeof TooltipPrimitive.Content>

export function TooltipPopup(props: TooltipPopupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TooltipPrimitive.Content
      data-slot="tooltip-content"
      class={cm(tooltipContentVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TooltipArrowProps = ComponentProps<typeof TooltipPrimitive.Arrow>

export function TooltipArrow(props: TooltipArrowProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TooltipPrimitive.Arrow
      data-slot="tooltip-arrow"
      class={cm(tooltipArrowVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TooltipArrowTipProps = ComponentProps<
  typeof TooltipPrimitive.ArrowTip
>

export function TooltipArrowTip(props: TooltipArrowTipProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TooltipPrimitive.ArrowTip
      data-slot="tooltip-arrow-tip"
      class={cm(tooltipArrowTipVariants(), lprops.class)}
      {...rprops}
    />
  )
}

function tooltipPlacement(side: TooltipSide, align: TooltipAlign) {
  return align === "center" ? side : `${side}-${align}`
}

export type TooltipContentProps = ComponentProps<
  typeof TooltipPrimitive.Content
> & {
  side?: TooltipSide
  align?: TooltipAlign
  sideOffset?: number
  alignOffset?: number
  showArrow?: boolean
  portalled?: boolean
}

export function TooltipContent(props: TooltipContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "children",
    "side",
    "align",
    "sideOffset",
    "alignOffset",
    "showArrow",
    "portalled",
  ])
  const tooltip = useTooltipContext()

  createEffect(() => {
    const hasPositioning =
      lprops.side !== undefined ||
      lprops.align !== undefined ||
      lprops.sideOffset !== undefined ||
      lprops.alignOffset !== undefined

    if (!hasPositioning) return

    const positioning = {
      placement: tooltipPlacement(
        lprops.side ?? "top",
        lprops.align ?? "center"
      ),
      offset: {
        mainAxis: lprops.sideOffset ?? 4,
        crossAxis: lprops.alignOffset ?? 0,
      },
    }

    untrack(() => tooltip().reposition(positioning))
  })

  const positioner = () => (
    <TooltipPositioner>
      <TooltipPopup class={lprops.class} {...rprops}>
        {lprops.children}
        <Show when={lprops.showArrow ?? true}>
          <TooltipArrow>
            <TooltipArrowTip />
          </TooltipArrow>
        </Show>
      </TooltipPopup>
    </TooltipPositioner>
  )

  return (
    <Show when={lprops.portalled ?? true} fallback={positioner}>
      <Portal>{positioner()}</Portal>
    </Show>
  )
}

export type TooltipContextProps = ComponentProps<
  typeof TooltipPrimitive.Context
>

export const TooltipContext = TooltipPrimitive.Context

export type TooltipProps = Omit<
  ComponentProps<typeof TooltipPrimitive.Root>,
  "children"
> & {
  content: JSX.Element | string
  trigger: NonNullable<
    ComponentProps<typeof TooltipPrimitive.Trigger>["asChild"]
  >
  showArrow?: boolean
  portalled?: boolean
  disabled?: boolean
  contentProps?: TooltipContentProps
}

function TooltipField(props: TooltipProps) {
  const [lprops, rprops] = splitProps(props, [
    "content",
    "trigger",
    "showArrow",
    "portalled",
    "disabled",
    "contentProps",
  ])

  return (
    <TooltipRoot disabled={lprops.disabled} {...rprops}>
      <TooltipTrigger asChild={lprops.trigger} />
      <TooltipContent
        showArrow={lprops.showArrow ?? true}
        portalled={lprops.portalled ?? true}
        {...lprops.contentProps}
      >
        {lprops.content}
      </TooltipContent>
    </TooltipRoot>
  )
}

export const Tooltip = Object.assign(TooltipField, {
  Root: TooltipRoot,
  RootProvider: TooltipRootProvider,
  Trigger: TooltipTrigger,
  Positioner: TooltipPositioner,
  Popup: TooltipPopup,
  Content: TooltipContent,
  Arrow: TooltipArrow,
  ArrowTip: TooltipArrowTip,
  Provider: TooltipProvider,
  Context: TooltipContext,
})
