import { Dialog as DialogPrimitive } from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { Button } from "#/components/ui/button"
import { MaybePortalled, MaybePortalledProps } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type SheetSide = "top" | "right" | "bottom" | "left"

export type SheetTriggerProps = DialogPrimitive.TriggerProps

export const SheetTrigger = DialogPrimitive.Trigger

export type SheetCloseProps = DialogPrimitive.CloseTriggerProps

export const SheetClose = DialogPrimitive.CloseTrigger

export type SheetPortalProps = MaybePortalledProps

export const SheetPortal = MaybePortalled

export type SheetOverlayProps = DialogPrimitive.BackdropProps

export function SheetOverlay(props: SheetOverlayProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Backdrop
      class={cm("<< cm_sheet_overlay_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SheetHeaderProps = ComponentProps<"div">

export function SheetHeader(props: SheetHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("<< cm_sheet_header_cva >>", lprops.class)} {...rprops} />
  )
}

export type SheetFooterProps = ComponentProps<"div">

export function SheetFooter(props: SheetFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("<< cm_sheet_footer_cva >>", lprops.class)} {...rprops} />
  )
}

export type SheetTitleProps = DialogPrimitive.TitleProps

export function SheetTitle(props: SheetTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Title
      class={cm("<< cm_sheet_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SheetDescriptionProps = DialogPrimitive.DescriptionProps

export function SheetDescription(props: SheetDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Description
      class={cm("<< cm_sheet_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SheetContentProps = DialogPrimitive.ContentProps & {
  /** Which edge the sheet is anchored to. Defaults to `right`. */
  side?: SheetSide
  /** Shows the dismiss button. Defaults to `true`. */
  showCloseButton?: boolean
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function SheetContent(props: SheetContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
    "showCloseButton",
    "side",
  ])

  return (
    <SheetPortal portalled={lprops.portalled}>
      <SheetOverlay />
      <DialogPrimitive.Positioner class="<< cm_sheet_positioner_cva >>">
        <DialogPrimitive.Content
          class={cm("<< cm_sheet_content_cva >>", lprops.class)}
          {...rprops}
          data-side={lprops.side ?? "right"}
        >
          {lprops.children}
          <Show when={lprops.showCloseButton ?? true}>
            <DialogPrimitive.CloseTrigger
              asChild={(triggerProps) => (
                <Button
                  {...triggerProps()}
                  scheme="ghost"
                  size="icon-sm"
                  class="<< cm_sheet_close_cva >>"
                >
                  <CloseIcon />
                  <span class="sr-only">Close</span>
                </Button>
              )}
            />
          </Show>
        </DialogPrimitive.Content>
      </DialogPrimitive.Positioner>
    </SheetPortal>
  )
}

export type SheetWrapperProps = Omit<DialogPrimitive.RootProps, "children"> & {
  children?: JSX.Element
  /** Ark trigger props applied through `asChild`. */
  trigger: NonNullable<DialogPrimitive.TriggerProps["asChild"]>
  title?: JSX.Element
  description?: JSX.Element
  footer?: JSX.Element
  side?: SheetSide
  showCloseButton?: boolean
  portalled?: boolean
}

function SheetWrapper(props: SheetWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "description",
    "footer",
    "portalled",
    "showCloseButton",
    "side",
    "title",
    "trigger",
  ])

  const title = children(() => lprops.title)
  const description = children(() => lprops.description)
  const footer = children(() => lprops.footer)

  return (
    <DialogPrimitive.Root {...rprops}>
      <DialogPrimitive.Trigger asChild={lprops.trigger} />
      <SheetContent
        portalled={lprops.portalled}
        showCloseButton={lprops.showCloseButton}
        side={lprops.side}
      >
        <Show when={title() || description()}>
          <SheetHeader>
            <Show when={title()}>
              <SheetTitle>{title()}</SheetTitle>
            </Show>
            <Show when={description()}>
              <SheetDescription>{description()}</SheetDescription>
            </Show>
          </SheetHeader>
        </Show>
        {lprops.children}
        <Show when={footer()}>
          <SheetFooter>{footer()}</SheetFooter>
        </Show>
      </SheetContent>
    </DialogPrimitive.Root>
  )
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export const Sheet = Object.assign(SheetWrapper, {
  ...DialogPrimitive,
  Portal: SheetPortal,
  Trigger: SheetTrigger,
  Close: SheetClose,
  Overlay: SheetOverlay,
  Content: SheetContent,
  Header: SheetHeader,
  Footer: SheetFooter,
  Title: SheetTitle,
  Description: SheetDescription,
})
