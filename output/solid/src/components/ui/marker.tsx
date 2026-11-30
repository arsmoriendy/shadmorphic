import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const markerCva = defineCvaConfig({
  variants: {
    variant: {
      default: "",
      separator: "before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border",
      border: "border-b  pb-2",
    },
  },
  defaultVariants: { variant: "default" },
})

export const markerVariants = cva("group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-sm text-muted-fg [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-fg", markerCva)

export type MarkerVariants = VariantProps<typeof markerVariants>

export type MarkerProps = ComponentProps<typeof ark.div> & MarkerVariants

export function Marker(props: MarkerProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.div
      data-slot="marker"
      data-variant={lprops.variant ?? "default"}
      class={cm(markerVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type MarkerIconProps = ComponentProps<typeof ark.span>

export function MarkerIcon(props: MarkerIconProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="marker-icon"
      aria-hidden="true"
      class={cm("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    />
  )
}

export type MarkerContentProps = ComponentProps<typeof ark.span>

export function MarkerContent(props: MarkerContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="marker-content"
      class={cm("min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-fg", lprops.class)}
      {...rprops}
    />
  )
}
