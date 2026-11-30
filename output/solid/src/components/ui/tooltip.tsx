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
      <TooltipPrimitive.Positioner class="isolate z-50">
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          class={cm("z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-fg px-3 py-1.5 text-xs text-bg has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
          {...rprops}
        >
          {lprops.children}
          <Show when={lprops.showArrow ?? true}>
            <TooltipPrimitive.Arrow class="[--arrow-size:10px] [--arrow-background:var(--fg)]">
              <TooltipPrimitive.ArrowTip class="rounded-tl-[2px]" />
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
