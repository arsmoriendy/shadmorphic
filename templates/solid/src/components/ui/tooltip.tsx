import { Tooltip as TooltipPrimitive } from "@ark-ui/solid"
import { JSX, Show, splitProps } from "solid-js"
import { Portal } from "solid-js/web"
import { cm } from "#/utils/cm"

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
        class="<< cm_tooltip_positioner_cva >>"
      >
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          class={cm("<< cm_tooltip_content_cva >>", lprops.class)}
          {...rprops}
        >
          {lprops.children}
          <Show when={lprops.showArrow ?? true}>
            <TooltipPrimitive.Arrow
              data-slot="tooltip-arrow"
              class="<< cm_tooltip_arrow_cva >>"
            >
              <TooltipPrimitive.ArrowTip
                data-slot="tooltip-arrow-tip"
                class="<< cm_tooltip_arrow_tip_cva >>"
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
