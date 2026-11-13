import { Tooltip as TooltipPrimitive } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { JSX, Show, splitProps } from "solid-js"
import { Portal } from "solid-js/web"
import { cm } from "#/utils/cm"

export const tooltipPositionerVariants = cva("<< cm_tooltip_positioner_cva >>")

export const tooltipContentVariants = cva("<< cm_tooltip_content_cva >>")

export const tooltipArrowVariants = cva("<< cm_tooltip_arrow_cva >>")

export const tooltipArrowTipVariants = cva("<< cm_tooltip_arrow_tip_cva >>")

export function TooltipRoot(props: TooltipPrimitive.RootProps) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

export function TooltipRootProvider(props: TooltipPrimitive.RootProviderProps) {
  return <TooltipPrimitive.RootProvider data-slot="tooltip" {...props} />
}

export function TooltipTrigger(props: TooltipPrimitive.TriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      class={lprops.class}
      {...rprops}
    />
  )
}

export type TooltipContentProps = TooltipPrimitive.ContentProps & {
  showArrow?: boolean
}

export function TooltipContent(props: TooltipContentProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children", "showArrow"])

  return (
    <Portal>
      <TooltipPrimitive.Positioner
        data-slot="tooltip-positioner"
        class={tooltipPositionerVariants()}
      >
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          class={cm(tooltipContentVariants(), lprops.class)}
          {...rprops}
        >
          {lprops.children}
          <Show when={lprops.showArrow ?? true}>
            <TooltipPrimitive.Arrow
              data-slot="tooltip-arrow"
              class={tooltipArrowVariants()}
            >
              <TooltipPrimitive.ArrowTip
                data-slot="tooltip-arrow-tip"
                class={tooltipArrowTipVariants()}
              />
            </TooltipPrimitive.Arrow>
          </Show>
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Positioner>
    </Portal>
  )
}

/**
 * Positioning is Ark-native: pass `positioning` through the Root props, for
 * example `{ placement: "right", offset: { mainAxis: 4 } }`. There are no
 * shadcn `side`/`align` props on the content.
 */
export type TooltipWrapperProps = Omit<
  TooltipPrimitive.RootProps,
  "children"
> & {
  content: JSX.Element | string
  contentProps?: TooltipContentProps
  trigger: NonNullable<TooltipPrimitive.TriggerProps["asChild"]>
  showArrow?: boolean
}

function WrappedTooltip(props: TooltipWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "content",
    "contentProps",
    "trigger",
    "showArrow",
  ])

  return (
    <TooltipRoot {...rprops}>
      <TooltipTrigger asChild={lprops.trigger} />
      <TooltipContent
        showArrow={lprops.showArrow ?? true}
        {...lprops.contentProps}
      >
        {lprops.content}
      </TooltipContent>
    </TooltipRoot>
  )
}

export const Tooltip = Object.assign(WrappedTooltip, {
  Root: TooltipRoot,
  RootProvider: TooltipRootProvider,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Context: TooltipPrimitive.Context,
})
