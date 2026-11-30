import { HoverCard as HoverCardPrimitive } from "@ark-ui/solid"
import { JSX, splitProps } from "solid-js"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type HoverCardTriggerProps = HoverCardPrimitive.TriggerProps

export function HoverCardTrigger(props: HoverCardTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return <HoverCardPrimitive.Trigger class={lprops.class} {...rprops} />
}

export type HoverCardContentProps = HoverCardPrimitive.ContentProps & {
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function HoverCardContent(props: HoverCardContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <HoverCardPrimitive.Positioner class="isolate z-50">
        <HoverCardPrimitive.Content
          class={cm("z-50 w-64 origin-(--transform-origin) rounded-lg bg-popover p-2.5 text-sm text-popover-fg shadow-md ring-1 ring-fg/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type HoverCardWrapperProps = Omit<
  HoverCardPrimitive.RootProps,
  "children"
> & {
  content: JSX.Element | string
  contentProps?: HoverCardContentProps
  trigger: NonNullable<HoverCardPrimitive.TriggerProps["asChild"]>
  portalled?: boolean
}

function WrappedHoverCard(props: HoverCardWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "content",
    "contentProps",
    "portalled",
    "trigger",
  ])

  return (
    <HoverCardPrimitive.Root {...rprops}>
      <HoverCardTrigger asChild={lprops.trigger} />
      <HoverCardContent portalled={lprops.portalled} {...lprops.contentProps}>
        {lprops.content}
      </HoverCardContent>
    </HoverCardPrimitive.Root>
  )
}

export const HoverCard = Object.assign(WrappedHoverCard, {
  ...HoverCardPrimitive,
  Trigger: HoverCardTrigger,
  Content: HoverCardContent,
})
