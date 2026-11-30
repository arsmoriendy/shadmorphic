import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const alertCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-card text-card-fg",
      destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current",
    },
  },
  defaultVariants: { variant: "default" },
})

export const alertVariants = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", alertCva)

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
      class={cm("font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-fg", lprops.class)}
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
      class={cm("text-sm text-balance text-muted-fg md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-fg [&_p:not(:last-child)]:mb-4", lprops.class)}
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
      class={cm("absolute top-2 right-2", lprops.class)}
      {...rprops}
    />
  )
}
