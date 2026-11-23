import {
  createToaster,
  Toast as ToastPrimitive,
  Toaster as ToasterPrimitive,
  useToastContext,
} from "@ark-ui/solid/toast"
import type {
  CreateToasterReturn,
  ToastOptions,
  ToasterProps as ArkToasterProps,
} from "@ark-ui/solid/toast"
import { Accessor, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { Button } from "#/components/ui/button"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

const defaultToaster = createToaster({
  placement: "bottom-end",
  overlap: true,
  pauseOnPageIdle: true,
  max: 5,
})

export const toast = defaultToaster
export const createToastManager = createToaster

export type ToastContentProps = ComponentProps<"div">

export function ToastContent(props: ToastContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <div class={cm("<< cm_toast_content_cva >>", lprops.class)} {...rprops}>
      {lprops.children}
    </div>
  )
}

export type ToastTitleProps = ToastPrimitive.TitleProps

export function ToastTitle(props: ToastTitleProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])
  const toast = useToastContext()

  return (
    <ToastPrimitive.Title
      class={cm("<< cm_toast_title_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children ?? toast().title}
    </ToastPrimitive.Title>
  )
}

export type ToastDescriptionProps = ToastPrimitive.DescriptionProps

export function ToastDescription(props: ToastDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])
  const toast = useToastContext()

  return (
    <ToastPrimitive.Description
      class={cm("<< cm_toast_description_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children ?? toast().description}
    </ToastPrimitive.Description>
  )
}

type ToastActionRender = NonNullable<
  ToastPrimitive.ActionTriggerProps["asChild"]
>

export type ToastActionProps = ToastPrimitive.ActionTriggerProps

export function ToastAction(props: ToastActionProps) {
  const [lprops, rprops] = splitProps(props, ["asChild", "children", "class"])

  const renderAction: ToastActionRender = (triggerProps) => (
    <Button {...triggerProps()} scheme="outline" size="sm">
      {lprops.children}
    </Button>
  )

  return (
    <ToastPrimitive.ActionTrigger
      asChild={lprops.asChild ?? renderAction}
      class={cm("<< cm_toast_action_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

type ToastCloseRender = NonNullable<ToastPrimitive.CloseTriggerProps["asChild"]>

export type ToastCloseProps = ToastPrimitive.CloseTriggerProps

export function ToastClose(props: ToastCloseProps) {
  const [lprops, rprops] = splitProps(props, ["asChild", "children", "class"])

  const renderClose: ToastCloseRender = (triggerProps) => (
    <Button {...triggerProps()} scheme="ghost" size="icon-sm">
      {lprops.children ?? <CloseIcon />}
    </Button>
  )

  return (
    <ToastPrimitive.CloseTrigger
      asChild={lprops.asChild ?? renderClose}
      aria-label="Close toast"
      class={cm("<< cm_toast_close_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ToastIconProps = {
  type: string | undefined
}

export function ToastIcon(props: ToastIconProps) {
  const icon = () => {
    switch (props.type) {
      case "success":
        return <CircleCheckIcon />
      case "info":
        return <InfoIcon />
      case "warning":
        return <TriangleAlertIcon />
      case "error":
        return <OctagonXIcon class="text-destructive" />
      case "loading":
        return <Loader2Icon class="animate-spin" />
      default:
        return null
    }
  }

  const content = icon()

  return (
    <Show when={content}>
      <span class="<< cm_toast_icon_cva >>">{content}</span>
    </Show>
  )
}

export type ToastProps = ToastPrimitive.RootProps

function ToastWrapper(props: ToastProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ToastPrimitive.Root
      class={cm("<< cm_toast_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
    </ToastPrimitive.Root>
  )
}

export type ToasterProps = Omit<ArkToasterProps, "children" | "toaster"> & {
  children?: (toast: Accessor<ToastOptions>) => JSX.Element
  portalled?: boolean
  toaster?: CreateToasterReturn
}

function ToasterWrapper(props: ToasterProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
    "toaster",
  ])

  const toaster = lprops.toaster ?? defaultToaster

  const renderToast = (toast: Accessor<ToastOptions>) => (
    <Toast>
      <ToastContent>
        <ToastIcon type={toast().type} />
        <div class="<< cm_toast_body_cva >>">
          <Show when={toast().title}>
            <ToastTitle />
          </Show>
          <Show when={toast().description}>
            <ToastDescription />
          </Show>
        </div>
        <Show when={toast().action}>
          {(action) => <ToastAction>{action().label}</ToastAction>}
        </Show>
        <ToastClose />
      </ToastContent>
    </Toast>
  )

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <ToasterPrimitive
        toaster={toaster}
        class={cm("<< cm_toast_viewport_cva >>", lprops.class)}
        {...rprops}
      >
        {lprops.children ?? renderToast}
      </ToasterPrimitive>
    </MaybePortalled>
  )
}

export const Toaster = ToasterWrapper

export const Toast = Object.assign(ToastWrapper, {
  ...ToastPrimitive,
  Content: ToastContent,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
  Icon: ToastIcon,
  useToastContext,
})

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

function CircleCheckIcon() {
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
      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  )
}

function InfoIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  )
}

function TriangleAlertIcon() {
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
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  )
}

function OctagonXIcon(props: { class?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class={props.class}
      aria-hidden="true"
    >
      <path d="m15 9-6 6" />
      <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      <path d="m9 9 6 6" />
    </svg>
  )
}

function Loader2Icon(props: { class?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class={props.class}
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}
