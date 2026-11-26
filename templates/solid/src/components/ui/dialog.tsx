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
  /** Extra classes applied to the positioner wrapper. */
  positionerClass?: string
}

export function DialogContent(props: DialogContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
    "positionerClass",
    "showCloseButton",
  ])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <DialogOverlay />
      <DialogPrimitive.Positioner
        class={cm("<< cm_dialog_positioner_cva >>", lprops.positionerClass)}
      >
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

type DialogBodyProps = {
  children?: JSX.Element
  title?: JSX.Element
  description?: JSX.Element
  footer?: JSX.Element
}

/**
 * Resolves the JSX props inside the dialog provider. `children()` runs eagerly,
 * so resolving them in the wrapper body would create dialog parts above
 * `DialogPrimitive.Root`, where the dialog context does not exist yet.
 */
function DialogBody(props: DialogBodyProps) {
  const title = children(() => props.title)
  const description = children(() => props.description)
  const footer = children(() => props.footer)

  return (
    <>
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
      {props.children}
      <Show when={footer()}>
        <DialogFooter>{footer()}</DialogFooter>
      </Show>
    </>
  )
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

  return (
    <DialogPrimitive.Root {...rprops}>
      <DialogPrimitive.Trigger asChild={lprops.trigger} />
      <DialogContent
        portalled={lprops.portalled}
        showCloseButton={lprops.showCloseButton}
      >
        <DialogBody
          title={lprops.title}
          description={lprops.description}
          footer={lprops.footer}
        >
          {lprops.children}
        </DialogBody>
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
