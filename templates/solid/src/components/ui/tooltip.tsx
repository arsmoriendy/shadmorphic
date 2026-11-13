import { Tooltip as TooltipPrimitive } from "@ark-ui/solid"
import { JSX, Show, splitProps } from "solid-js"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export function TooltipTrigger(props: TooltipPrimitive.TriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return <TooltipPrimitive.Trigger class={lprops.class} {...rprops} />
}

export type TooltipContentProps = TooltipPrimitive.ContentProps & {
  showArrow?: boolean
  portalled?: boolean
}

export function TooltipContent(props: TooltipContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "children",
    "showArrow",
    "portalled",
  ])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <TooltipPrimitive.Positioner class="<< cm_tooltip_positioner_cva >>">
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          class={cm("<< cm_tooltip_content_cva >>", lprops.class)}
          {...rprops}
        >
          {lprops.children}
          <Show when={lprops.showArrow ?? true}>
            <TooltipPrimitive.Arrow class="<< cm_tooltip_arrow_cva >>">
              <TooltipPrimitive.ArrowTip class="<< cm_tooltip_arrow_tip_cva >>" />
            </TooltipPrimitive.Arrow>
          </Show>
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type TooltipWrapperProps = Omit<
  TooltipPrimitive.RootProps,
  "children"
> & {
  content: JSX.Element | string
  contentProps?: TooltipContentProps
  trigger: NonNullable<TooltipPrimitive.TriggerProps["asChild"]>
  showArrow?: boolean
  portalled?: boolean
}

function WrappedTooltip(props: TooltipWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "content",
    "contentProps",
    "trigger",
    "showArrow",
    "portalled",
  ])

  return (
    <TooltipPrimitive.Root {...rprops}>
      <TooltipTrigger asChild={lprops.trigger} />
      <TooltipContent
        showArrow={lprops.showArrow}
        portalled={lprops.portalled}
        {...lprops.contentProps}
      >
        {lprops.content}
      </TooltipContent>
    </TooltipPrimitive.Root>
  )
}

export const Tooltip = Object.assign(WrappedTooltip, {
  ...TooltipPrimitive,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
})
