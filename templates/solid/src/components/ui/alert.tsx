import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const alertCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_alert_cva >>",
      destructive: "<< cm_destructive_alert_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const alertVariants = cva("<< cm_alert_cva >>", alertCva)

export type AlertVariants = VariantProps<typeof alertVariants>

export type AlertProps = ComponentProps<typeof ark.div> & AlertVariants & {}

export function Alert(props: AlertProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.div
      data-slot="alert"
      role="alert"
      class={cm(alertVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type AlertTitleProps = ComponentProps<typeof ark.div>

export function AlertTitle(props: AlertTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="alert-title"
      class={cm("<< cm_alert_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertDescriptionProps = ComponentProps<typeof ark.div>

export function AlertDescription(props: AlertDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="alert-description"
      class={cm("<< cm_alert_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AlertActionProps = ComponentProps<typeof ark.div>

export function AlertAction(props: AlertActionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="alert-action"
      class={cm("<< cm_alert_action_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
