import { Dialog as DialogPrimitive } from "@ark-ui/solid"
import {
  children,
  ComponentProps,
  JSX,
  ParentProps,
  Show,
  splitProps,
} from "solid-js"
import { Button, ButtonProps } from "#/components/ui/button"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type AlertDialogOverlayProps = DialogPrimitive.BackdropProps

export function AlertDialogOverlay(props: AlertDialogOverlayProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Backdrop
      class={cm("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDialogPortalProps = ParentProps<{
  /** Renders the content inside a portal. Defaults to `true`. */
  portalled?: boolean
}>

export function AlertDialogPortal(props: AlertDialogPortalProps) {
  const [lprops] = splitProps(props, ["children", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      {lprops.children}
    </MaybePortalled>
  )
}

export type AlertDialogHeaderProps = ComponentProps<"div">

export function AlertDialogHeader(props: AlertDialogHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      class={cm("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDialogFooterProps = ComponentProps<"div">

export function AlertDialogFooter(props: AlertDialogFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      class={cm("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDialogMediaProps = ComponentProps<"div">

export function AlertDialogMedia(props: AlertDialogMediaProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="alert-dialog-media"
      class={cm("mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDialogTitleProps = DialogPrimitive.TitleProps

export function AlertDialogTitle(props: AlertDialogTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Title
      class={cm("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDialogDescriptionProps = DialogPrimitive.DescriptionProps

export function AlertDialogDescription(props: AlertDialogDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DialogPrimitive.Description
      class={cm("text-sm text-balance text-muted-fg md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDialogContentProps = DialogPrimitive.ContentProps & {
  size?: "default" | "sm"
  /** Renders the content inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function AlertDialogContent(props: AlertDialogContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
    "size",
  ])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <AlertDialogOverlay />
      <DialogPrimitive.Positioner class="fixed inset-0 z-50 flex items-center justify-center">
        <DialogPrimitive.Content
          role="alertdialog"
          data-size={lprops.size ?? "default"}
          class={cm("group/alert-dialog-content relative z-50 grid w-full gap-4 rounded-xl bg-popover p-4 text-popover-fg ring-1 ring-fg/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type AlertDialogActionProps = Omit<
  DialogPrimitive.CloseTriggerProps,
  "asChild"
> &
  Pick<ButtonProps, "scheme" | "size">

export function AlertDialogAction(props: AlertDialogActionProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "scheme",
    "size",
  ])

  return (
    <DialogPrimitive.CloseTrigger
      {...rprops}
      asChild={(triggerProps) => (
        <Button
          {...triggerProps()}
          class={lprops.class}
          scheme={lprops.scheme}
          size={lprops.size}
        >
          {lprops.children}
        </Button>
      )}
    />
  )
}

export type AlertDialogCancelProps = Omit<
  DialogPrimitive.CloseTriggerProps,
  "asChild"
> &
  Pick<ButtonProps, "scheme" | "size">

export function AlertDialogCancel(props: AlertDialogCancelProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "scheme",
    "size",
  ])

  return (
    <DialogPrimitive.CloseTrigger
      {...rprops}
      asChild={(triggerProps) => (
        <Button
          {...triggerProps()}
          class={lprops.class}
          scheme={lprops.scheme ?? "outline"}
          size={lprops.size}
        >
          {lprops.children}
        </Button>
      )}
    />
  )
}

export type AlertDialogWrapperProps = Omit<
  DialogPrimitive.RootProps,
  "children"
> & {
  children?: JSX.Element
  /** Ark trigger props applied through `asChild`. */
  trigger: NonNullable<DialogPrimitive.TriggerProps["asChild"]>
  title?: JSX.Element
  description?: JSX.Element
  media?: JSX.Element
  footer?: JSX.Element
  size?: "default" | "sm"
  portalled?: boolean
}

type AlertDialogBodyProps = {
  children?: JSX.Element
  title?: JSX.Element
  description?: JSX.Element
  media?: JSX.Element
  footer?: JSX.Element
}

/**
 * Resolves the JSX props inside the dialog provider. `children()` runs eagerly,
 * so resolving them in the wrapper body would create parts such as
 * `AlertDialogAction` above `DialogPrimitive.Root`, where the dialog context
 * does not exist yet.
 */
function AlertDialogBody(props: AlertDialogBodyProps) {
  const title = children(() => props.title)
  const description = children(() => props.description)
  const media = children(() => props.media)
  const footer = children(() => props.footer)

  return (
    <>
      <Show when={title() || description() || media()}>
        <AlertDialogHeader>
          <Show when={media()}>{media()}</Show>
          <Show when={title()}>
            <AlertDialogTitle>{title()}</AlertDialogTitle>
          </Show>
          <Show when={description()}>
            <AlertDialogDescription>{description()}</AlertDialogDescription>
          </Show>
        </AlertDialogHeader>
      </Show>
      {props.children}
      <Show when={footer()}>
        <AlertDialogFooter>{footer()}</AlertDialogFooter>
      </Show>
    </>
  )
}

function AlertDialogWrapper(props: AlertDialogWrapperProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "description",
    "footer",
    "media",
    "portalled",
    "size",
    "title",
    "trigger",
  ])

  return (
    <DialogPrimitive.Root {...rprops} role="alertdialog">
      <DialogPrimitive.Trigger asChild={lprops.trigger} />
      <AlertDialogContent portalled={lprops.portalled} size={lprops.size}>
        <AlertDialogBody
          title={lprops.title}
          description={lprops.description}
          media={lprops.media}
          footer={lprops.footer}
        >
          {lprops.children}
        </AlertDialogBody>
      </AlertDialogContent>
    </DialogPrimitive.Root>
  )
}

export const AlertDialogTrigger = DialogPrimitive.Trigger

export const AlertDialog = Object.assign(AlertDialogWrapper, {
  ...DialogPrimitive,
  Trigger: AlertDialogTrigger,
  Portal: AlertDialogPortal,
  Overlay: AlertDialogOverlay,
  Content: AlertDialogContent,
  Header: AlertDialogHeader,
  Footer: AlertDialogFooter,
  Media: AlertDialogMedia,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Action: AlertDialogAction,
  Cancel: AlertDialogCancel,
})
