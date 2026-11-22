import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const emptyMediaCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_empty_media_cva >>",
      icon: "<< cm_icon_empty_media_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const emptyMediaVariants = cva(
  "<< cm_empty_media_cva >>",
  emptyMediaCva
)

export type EmptyMediaVariants = VariantProps<typeof emptyMediaVariants>

export type EmptyProps = ComponentProps<typeof ark.div>

export function Empty(props: EmptyProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="empty"
      class={cm("<< cm_empty_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type EmptyHeaderProps = ComponentProps<typeof ark.div>

export function EmptyHeader(props: EmptyHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="empty-header"
      class={cm("<< cm_empty_header_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type EmptyMediaProps = ComponentProps<typeof ark.div> &
  EmptyMediaVariants

export function EmptyMedia(props: EmptyMediaProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.div
      data-slot="empty-icon"
      data-variant={lprops.variant ?? "default"}
      class={cm(emptyMediaVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type EmptyTitleProps = ComponentProps<typeof ark.div>

export function EmptyTitle(props: EmptyTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="empty-title"
      class={cm("<< cm_empty_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type EmptyDescriptionProps = ComponentProps<typeof ark.div>

export function EmptyDescription(props: EmptyDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="empty-description"
      class={cm("<< cm_empty_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type EmptyContentProps = ComponentProps<typeof ark.div>

export function EmptyContent(props: EmptyContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="empty-content"
      class={cm("<< cm_empty_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
