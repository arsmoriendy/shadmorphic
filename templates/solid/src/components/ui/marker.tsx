import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const markerCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_marker_cva >>",
      separator: "<< cm_separator_marker_cva >>",
      border: "<< cm_border_marker_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const markerVariants = cva("<< cm_marker_cva >>", markerCva)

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
      class={cm("<< cm_marker_icon_cva >>", lprops.class)}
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
      class={cm("<< cm_marker_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
