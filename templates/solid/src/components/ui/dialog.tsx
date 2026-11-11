import { Dialog as DialogPrimitive } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, JSX, Show, splitProps } from "solid-js"
import { Portal } from "solid-js/web"
import { Button } from "#/components/ui/button"
import { cm } from "#/utils/cm"

export const dialogOverlayVariants = cva("<< cm_dialog_overlay_cva >>")

export const dialogPositionerVariants = cva("<< cm_dialog_positioner_cva >>")

export const dialogContentVariants = cva("<< cm_dialog_content_cva >>")

export const dialogHeaderVariants = cva("<< cm_dialog_header_cva >>")

export const dialogFooterVariants = cva("<< cm_dialog_footer_cva >>")

export const dialogTitleVariants = cva("<< cm_dialog_title_cva >>")

export const dialogDescriptionVariants = cva("<< cm_dialog_description_cva >>")

export const dialogCloseVariants = cva("<< cm_dialog_close_cva >>")

export type DialogRootProps = ComponentProps<typeof DialogPrimitive.Root>

export function DialogRoot(props: DialogRootProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

export type DialogRootProviderProps = ComponentProps<
  typeof DialogPrimitive.RootProvider
>

export function DialogRootProvider(props: DialogRootProviderProps) {
  return <DialogPrimitive.RootProvider data-slot="dialog" {...props} />
}

export type DialogTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>

export function DialogTrigger(props: DialogTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      class={lprops.class}
      {...rprops}
    />
  )
}

export type DialogPortalProps = ComponentProps<typeof Portal> & {
  /** When `false`, renders the parts in place instead of a portal. */
  portalled?: boolean
}

export function DialogPortal(props: DialogPortalProps) {
  const [lprops, rprops] = splitProps(props, ["children", "portalled"])

  return (
    <Show
      when={lprops.portalled ?? true}
      fallback={<div data-slot="dialog-portal">{lprops.children}</div>}
    >
      <Portal {...rprops}>
        <div data-slot="dialog-portal">{lprops.children}</div>
      </Portal>
    </Show>
  )
}

export type DialogOverlayProps = ComponentProps<typeof DialogPrimitive.Backdrop>

export function DialogOverlay(props: DialogOverlayProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      class={cm(dialogOverlayVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type DialogPositionerProps = ComponentProps<
  typeof DialogPrimitive.Positioner
>

export function DialogPositioner(props: DialogPositionerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Positioner
      data-slot="dialog-positioner"
      class={cm(dialogPositionerVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type DialogPopupProps = ComponentProps<typeof DialogPrimitive.Content>

export function DialogPopup(props: DialogPopupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Content
      data-slot="dialog-content"
      class={cm(dialogContentVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type DialogCloseProps = ComponentProps<
  typeof DialogPrimitive.CloseTrigger
>

export function DialogClose(props: DialogCloseProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.CloseTrigger
      data-slot="dialog-close"
      class={lprops.class}
      {...rprops}
    />
  )
}

export type DialogHeaderProps = ComponentProps<"div">

export function DialogHeader(props: DialogHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="dialog-header"
      class={cm(dialogHeaderVariants(), lprops.class)}
      {...rprops}
    />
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
    <div
      data-slot="dialog-footer"
      class={cm(dialogFooterVariants(), lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <Show when={lprops.showCloseButton}>
        <DialogClose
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

export type DialogTitleProps = ComponentProps<typeof DialogPrimitive.Title>

export function DialogTitle(props: DialogTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      class={cm(dialogTitleVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type DialogDescriptionProps = ComponentProps<
  typeof DialogPrimitive.Description
>

export function DialogDescription(props: DialogDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      class={cm(dialogDescriptionVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export const DialogContext = DialogPrimitive.Context

export type DialogContentProps = DialogPopupProps & {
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
    <DialogPortal portalled={lprops.portalled}>
      <DialogOverlay />
      <DialogPositioner>
        <DialogPopup class={lprops.class} {...rprops}>
          {lprops.children}
          <Show when={lprops.showCloseButton ?? true}>
            <DialogClose
              asChild={(triggerProps) => (
                <Button
                  {...triggerProps()}
                  scheme="ghost"
                  size="icon-sm"
                  class={cm(dialogCloseVariants())}
                >
                  <CloseIcon />
                  <span class="sr-only">Close</span>
                </Button>
              )}
            />
          </Show>
        </DialogPopup>
      </DialogPositioner>
    </DialogPortal>
  )
}

export type DialogProps = DialogRootProps & {
  /** Ark trigger props applied through `asChild`. */
  trigger?: DialogTriggerProps["asChild"]
  title?: JSX.Element
  description?: JSX.Element
  footer?: JSX.Element
  showCloseButton?: boolean
  portalled?: boolean
}

function DialogField(props: DialogProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "description",
    "footer",
    "portalled",
    "showCloseButton",
    "title",
    "trigger",
  ])

  return (
    <DialogRoot {...rprops}>
      <Show when={lprops.trigger}>
        {(trigger) => <DialogTrigger asChild={trigger()} />}
      </Show>
      <DialogContent
        portalled={lprops.portalled}
        showCloseButton={lprops.showCloseButton}
      >
        <Show when={lprops.title || lprops.description}>
          <DialogHeader>
            <Show when={lprops.title}>
              <DialogTitle>{lprops.title}</DialogTitle>
            </Show>
            <Show when={lprops.description}>
              <DialogDescription>{lprops.description}</DialogDescription>
            </Show>
          </DialogHeader>
        </Show>
        {lprops.children}
        <Show when={lprops.footer}>
          <DialogFooter>{lprops.footer}</DialogFooter>
        </Show>
      </DialogContent>
    </DialogRoot>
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

export const Dialog = Object.assign(DialogField, {
  Root: DialogRoot,
  RootProvider: DialogRootProvider,
  Trigger: DialogTrigger,
  Portal: DialogPortal,
  Overlay: DialogOverlay,
  Positioner: DialogPositioner,
  Popup: DialogPopup,
  Content: DialogContent,
  Header: DialogHeader,
  Footer: DialogFooter,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
  Context: DialogContext,
})
