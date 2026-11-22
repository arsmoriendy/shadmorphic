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
      <HoverCardPrimitive.Positioner class="<< cm_hover_card_positioner_cva >>">
        <HoverCardPrimitive.Content
          class={cm("<< cm_hover_card_content_cva >>", lprops.class)}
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
