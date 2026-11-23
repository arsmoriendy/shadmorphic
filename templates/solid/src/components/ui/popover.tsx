import { Popover as PopoverPrimitive } from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type PopoverTriggerProps = PopoverPrimitive.TriggerProps

export function PopoverTrigger(props: PopoverTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return <PopoverPrimitive.Trigger class={lprops.class} {...rprops} />
}

export type PopoverContentProps = PopoverPrimitive.ContentProps & {
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function PopoverContent(props: PopoverContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <PopoverPrimitive.Positioner class="<< cm_popover_positioner_cva >>">
        <PopoverPrimitive.Content
          class={cm("<< cm_popover_content_cva >>", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type PopoverHeaderProps = ComponentProps<"div">

export function PopoverHeader(props: PopoverHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("<< cm_popover_header_cva >>", lprops.class)} {...rprops} />
  )
}

export type PopoverTitleProps = PopoverPrimitive.TitleProps

export function PopoverTitle(props: PopoverTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <PopoverPrimitive.Title
      class={cm("<< cm_popover_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type PopoverDescriptionProps = PopoverPrimitive.DescriptionProps

export function PopoverDescription(props: PopoverDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <PopoverPrimitive.Description
      class={cm("<< cm_popover_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type PopoverWrapperProps = Omit<
  PopoverPrimitive.RootProps,
  "children"
> & {
  children?: JSX.Element
  /** Props forwarded to the content. */
  contentProps?: PopoverContentProps
  description?: JSX.Element
  /** Ark trigger props applied through `asChild`. */
  trigger: NonNullable<PopoverPrimitive.TriggerProps["asChild"]>
  title?: JSX.Element
  portalled?: boolean
}

type PopoverBodyProps = {
  children?: JSX.Element
  title?: JSX.Element
  description?: JSX.Element
}

/**
 * Resolves the JSX props inside the popover provider. `children()` runs
 * eagerly, so resolving them in the wrapper body would create popover parts
 * above `PopoverPrimitive.Root`, where the popover context does not exist yet.
 */
function PopoverBody(props: PopoverBodyProps) {
  const title = children(() => props.title)
  const description = children(() => props.description)

  return (
    <>
      <Show when={title() || description()}>
        <PopoverHeader>
          <Show when={title()}>
            <PopoverTitle>{title()}</PopoverTitle>
          </Show>
          <Show when={description()}>
            <PopoverDescription>{description()}</PopoverDescription>
          </Show>
        </PopoverHeader>
      </Show>
      {props.children}
    </>
  )
}

function PopoverWrapper(props: PopoverWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "contentProps",
    "description",
    "portalled",
    "title",
    "trigger",
  ])

  return (
    <PopoverPrimitive.Root {...rprops}>
      <PopoverPrimitive.Trigger asChild={lprops.trigger} />
      <PopoverContent portalled={lprops.portalled} {...lprops.contentProps}>
        <PopoverBody title={lprops.title} description={lprops.description}>
          {lprops.children}
        </PopoverBody>
      </PopoverContent>
    </PopoverPrimitive.Root>
  )
}

export const Popover = Object.assign(PopoverWrapper, {
  ...PopoverPrimitive,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Header: PopoverHeader,
  Title: PopoverTitle,
  Description: PopoverDescription,
})
