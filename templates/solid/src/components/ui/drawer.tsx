import { Drawer as DrawerPrimitive, useDrawerContext } from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { MaybePortalled, MaybePortalledProps } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type DrawerOverlayProps = DrawerPrimitive.BackdropProps

export function DrawerOverlay(props: DrawerOverlayProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Backdrop
      class={cm("<< cm_drawer_overlay_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DrawerSwipeHandleProps = DrawerPrimitive.GrabberProps

export function DrawerSwipeHandle(props: DrawerSwipeHandleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Grabber
      aria-hidden="true"
      class={cm("<< cm_drawer_swipe_handle_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DrawerContentProps = DrawerPrimitive.ContentProps & {
  /** Shows the drag handle above the drawer body. Defaults to `false`. */
  showSwipeHandle?: boolean
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function DrawerContent(props: DrawerContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
    "showSwipeHandle",
  ])

  const drawer = useDrawerContext()

  const modal = () => drawer().modal
  const hasSnapPoints = () => {
    const points = drawer().snapPoints

    return points.length > 0
  }
  const swipeAxis = () => {
    const direction = drawer().swipeDirection

    return direction === "up" || direction === "down" ? "y" : "x"
  }

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <Show when={modal()}>
        <DrawerOverlay data-snap-points={hasSnapPoints() ? "" : undefined} />
      </Show>
      <DrawerPrimitive.Positioner
        data-modal={modal() ? "true" : "false"}
        class="<< cm_drawer_positioner_cva >>"
      >
        <DrawerPrimitive.Content
          data-swipe-axis={swipeAxis()}
          data-snap-points={hasSnapPoints() ? "" : undefined}
          class={cm("<< cm_drawer_popup_cva >>", lprops.class)}
          {...rprops}
        >
          <Show when={lprops.showSwipeHandle}>
            <DrawerSwipeHandle />
          </Show>
          <div class="<< cm_drawer_content_cva >>">{lprops.children}</div>
        </DrawerPrimitive.Content>
      </DrawerPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type DrawerHeaderProps = ComponentProps<"div">

export function DrawerHeader(props: DrawerHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("<< cm_drawer_header_cva >>", lprops.class)} {...rprops} />
  )
}

export type DrawerFooterProps = ComponentProps<"div">

export function DrawerFooter(props: DrawerFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("<< cm_drawer_footer_cva >>", lprops.class)} {...rprops} />
  )
}

export type DrawerTitleProps = DrawerPrimitive.TitleProps

export function DrawerTitle(props: DrawerTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Title
      class={cm("<< cm_drawer_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DrawerDescriptionProps = DrawerPrimitive.DescriptionProps

export function DrawerDescription(props: DrawerDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Description
      class={cm("<< cm_drawer_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DrawerTriggerProps = DrawerPrimitive.TriggerProps

export const DrawerTrigger = DrawerPrimitive.Trigger

export type DrawerCloseProps = DrawerPrimitive.CloseTriggerProps

export const DrawerClose = DrawerPrimitive.CloseTrigger

export type DrawerPortalProps = MaybePortalledProps

export const DrawerPortal = MaybePortalled

export type DrawerWrapperProps = Omit<DrawerPrimitive.RootProps, "children"> & {
  children?: JSX.Element
  /** Extra classes for the drawer popup. */
  class?: string
  /** Ark trigger props applied through `asChild`. */
  trigger: NonNullable<DrawerPrimitive.TriggerProps["asChild"]>
  title?: JSX.Element
  description?: JSX.Element
  footer?: JSX.Element
  showSwipeHandle?: boolean
  portalled?: boolean
}

type DrawerBodyProps = {
  children?: JSX.Element
  title?: JSX.Element
  description?: JSX.Element
  footer?: JSX.Element
}

/**
 * Resolves the JSX props inside the drawer provider. `children()` runs eagerly,
 * so resolving them in the wrapper body would create drawer parts above
 * `DrawerPrimitive.Root`, where the drawer context does not exist yet.
 */
function DrawerBody(props: DrawerBodyProps) {
  const title = children(() => props.title)
  const description = children(() => props.description)
  const footer = children(() => props.footer)

  return (
    <>
      <Show when={title() || description()}>
        <DrawerHeader>
          <Show when={title()}>
            <DrawerTitle>{title()}</DrawerTitle>
          </Show>
          <Show when={description()}>
            <DrawerDescription>{description()}</DrawerDescription>
          </Show>
        </DrawerHeader>
      </Show>
      {props.children}
      <Show when={footer()}>
        <DrawerFooter>{footer()}</DrawerFooter>
      </Show>
    </>
  )
}

function DrawerWrapper(props: DrawerWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "description",
    "footer",
    "portalled",
    "showSwipeHandle",
    "title",
    "trigger",
  ])

  return (
    <DrawerPrimitive.Root {...rprops}>
      <DrawerPrimitive.Trigger asChild={lprops.trigger} />
      <DrawerContent
        class={lprops.class}
        portalled={lprops.portalled}
        showSwipeHandle={lprops.showSwipeHandle}
      >
        <DrawerBody
          title={lprops.title}
          description={lprops.description}
          footer={lprops.footer}
        >
          {lprops.children}
        </DrawerBody>
      </DrawerContent>
    </DrawerPrimitive.Root>
  )
}

export const Drawer = Object.assign(DrawerWrapper, {
  ...DrawerPrimitive,
  Portal: DrawerPortal,
  Overlay: DrawerOverlay,
  Trigger: DrawerTrigger,
  Close: DrawerClose,
  Content: DrawerContent,
  Header: DrawerHeader,
  Footer: DrawerFooter,
  Title: DrawerTitle,
  Description: DrawerDescription,
  SwipeHandle: DrawerSwipeHandle,
})
