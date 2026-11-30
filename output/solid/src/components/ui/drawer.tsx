import { Drawer as DrawerPrimitive, useDrawerContext } from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { MaybePortalled, MaybePortalledProps } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type DrawerOverlayProps = DrawerPrimitive.BackdropProps

export function DrawerOverlay(props: DrawerOverlayProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Backdrop
      class={cm("fixed inset-0 z-50 min-h-dvh bg-black/10 opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] select-none data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=closed]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-snap-points:[--drawer-overlay-min-opacity:0.5] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-swiping:duration-0 supports-backdrop-filter:backdrop-blur-xs supports-[-webkit-touch-callout:none]:absolute", lprops.class)}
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
      class={cm("relative z-10 flex shrink-0 cursor-grab transition-opacity duration-200 group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=x]/drawer-popup:w-3 group-data-[swipe-axis=x]/drawer-popup:items-center group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:justify-center group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=left]/drawer-popup:justify-start group-data-[swipe-direction=right]/drawer-popup:justify-end group-data-[swipe-direction=up]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:items-start after:block after:shrink-0 after:rounded-full after:bg-muted group-data-[swipe-axis=x]/drawer-popup:after:h-24 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-24 active:cursor-grabbing", lprops.class)}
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
        class="pointer-events-none fixed inset-0 z-50 select-none data-[modal=true]:pointer-events-auto"
      >
        <DrawerPrimitive.Content
          data-swipe-axis={swipeAxis()}
          data-snap-points={hasSnapPoints() ? "" : undefined}
          class={cm("group/drawer-popup pointer-events-auto fixed z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] flex-col bg-popover text-sm text-popover-fg transition-[transform,height,opacity,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform outline-none select-none [interpolate-size:allow-keywords] data-[swipe-direction=down]:rounded-t-xl data-[swipe-direction=down]:border-t data-[swipe-direction=left]:rounded-r-xl data-[swipe-direction=left]:border-r data-[swipe-direction=right]:rounded-l-xl data-[swipe-direction=right]:border-l data-[swipe-direction=up]:rounded-b-xl data-[swipe-direction=up]:border-b data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95 after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-popover)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full [--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=x]:[--drawer-content-width:75%] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] data-[swipe-axis=x]:sm:[--drawer-content-width:24rem] [--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05] data-[state=closed]:transform-(--closed-transform) data-[state=closed]:opacity-[0.9999] data-[state=closed]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 data-[state=closed]:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[state=open]:animate-in data-swiping:duration-0 data-[state=closed]:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[swipe-direction=down]:data-[state=open]:slide-in-from-bottom data-[swipe-direction=up]:data-[state=open]:slide-in-from-top data-[swipe-direction=left]:data-[state=open]:slide-in-from-left data-[swipe-direction=right]:data-[state=open]:slide-in-from-right data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height) data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))] data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]", lprops.class)}
          {...rprops}
        >
          <Show when={lprops.showSwipeHandle}>
            <DrawerSwipeHandle />
          </Show>
          <div class="flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-300 ease-[cubic-bezier(0.45,1.005,0,1.005)] select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none">{lprops.children}</div>
        </DrawerPrimitive.Content>
      </DrawerPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type DrawerHeaderProps = ComponentProps<"div">

export function DrawerHeader(props: DrawerHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("flex shrink-0 flex-col gap-0.5 p-4 pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-0.5 md:text-left", lprops.class)} {...rprops} />
  )
}

export type DrawerFooterProps = ComponentProps<"div">

export function DrawerFooter(props: DrawerFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0", lprops.class)} {...rprops} />
  )
}

export type DrawerTitleProps = DrawerPrimitive.TitleProps

export function DrawerTitle(props: DrawerTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Title
      class={cm("font-heading text-base font-medium text-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type DrawerDescriptionProps = DrawerPrimitive.DescriptionProps

export function DrawerDescription(props: DrawerDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DrawerPrimitive.Description
      class={cm("text-sm text-balance text-muted-fg", lprops.class)}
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
