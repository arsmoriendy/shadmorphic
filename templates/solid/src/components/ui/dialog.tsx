import { Dialog as DialogPrimitive } from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { Button } from "#/components/ui/button"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type DialogOverlayProps = DialogPrimitive.BackdropProps

export function DialogOverlay(props: DialogOverlayProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Backdrop
      class={cm("<< cm_dialog_overlay_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DialogHeaderProps = ComponentProps<"div">

export function DialogHeader(props: DialogHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div class={cm("<< cm_dialog_header_cva >>", lprops.class)} {...rprops} />
  )
}

export type DialogFooterProps = ComponentProps<"div"> & {
  /** Renders a close button built from `<Button scheme="outline">`. */
  showCloseButton?: boolean
}

export function DialogFooter(props: DialogFooterProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "showCloseButton",
  ])

  return (
    <div class={cm("<< cm_dialog_footer_cva >>", lprops.class)} {...rprops}>
      {lprops.children}
      <Show when={lprops.showCloseButton}>
        <DialogPrimitive.CloseTrigger
          asChild={(triggerProps) => (
            <Button {...triggerProps()} scheme="outline">
              Close
            </Button>
          )}
        />
      </Show>
    </div>
  )
}

export type DialogTitleProps = DialogPrimitive.TitleProps

export function DialogTitle(props: DialogTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Title
      class={cm("<< cm_dialog_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DialogDescriptionProps = DialogPrimitive.DescriptionProps

export function DialogDescription(props: DialogDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Description
      class={cm("<< cm_dialog_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DialogContentProps = DialogPrimitive.ContentProps & {
  /** Shows the top-right dismiss button. Defaults to `true`. */
  showCloseButton?: boolean
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function DialogContent(props: DialogContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
    "showCloseButton",
  ])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <DialogOverlay />
      <DialogPrimitive.Positioner class="<< cm_dialog_positioner_cva >>">
        <DialogPrimitive.Content
          class={cm("<< cm_dialog_content_cva >>", lprops.class)}
          {...rprops}
        >
          {lprops.children}
          <Show when={lprops.showCloseButton ?? true}>
            <DialogPrimitive.CloseTrigger
              asChild={(triggerProps) => (
                <Button
                  {...triggerProps()}
                  scheme="ghost"
                  size="icon-sm"
                  class="<< cm_dialog_close_cva >>"
                >
                  <CloseIcon />
                  <span class="sr-only">Close</span>
                </Button>
              )}
            />
          </Show>
        </DialogPrimitive.Content>
      </DialogPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type DialogWrapperProps = Omit<DialogPrimitive.RootProps, "children"> & {
  children?: JSX.Element
  /** Ark trigger props applied through `asChild`. */
  trigger: NonNullable<DialogPrimitive.TriggerProps["asChild"]>
  title?: JSX.Element
  description?: JSX.Element
  footer?: JSX.Element
  showCloseButton?: boolean
  portalled?: boolean
}

function DialogWrapper(props: DialogWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "description",
    "footer",
    "portalled",
    "showCloseButton",
    "title",
    "trigger",
  ])

  const title = children(() => lprops.title)
  const description = children(() => lprops.description)
  const footer = children(() => lprops.footer)

  return (
    <DialogPrimitive.Root {...rprops}>
      <DialogPrimitive.Trigger asChild={lprops.trigger} />
      <DialogContent
        portalled={lprops.portalled}
        showCloseButton={lprops.showCloseButton}
      >
        <Show when={title() || description()}>
          <DialogHeader>
            <Show when={title()}>
              <DialogTitle>{title()}</DialogTitle>
            </Show>
            <Show when={description()}>
              <DialogDescription>{description()}</DialogDescription>
            </Show>
          </DialogHeader>
        </Show>
        {lprops.children}
        <Show when={footer()}>
          <DialogFooter>{footer()}</DialogFooter>
        </Show>
      </DialogContent>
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

export const Dialog = Object.assign(DialogWrapper, {
  ...DialogPrimitive,
  Overlay: DialogOverlay,
  Content: DialogContent,
  Header: DialogHeader,
  Footer: DialogFooter,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogPrimitive.CloseTrigger,
})
