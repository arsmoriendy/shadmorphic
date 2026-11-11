import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Separator } from "#/components/ui/separator"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const itemGroupVariants = cva("<< cm_item_group_cva >>")

export const itemSeparatorVariants = cva("<< cm_item_separator_cva >>")

export const itemCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_item_default_cva >>",
      outline: "<< cm_item_outline_cva >>",
      muted: "<< cm_item_muted_cva >>",
    },
    size: {
      default: "<< cm_item_size_default_cva >>",
      sm: "<< cm_item_size_sm_cva >>",
      xs: "<< cm_item_size_xs_cva >>",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const itemVariants = cva("<< cm_item_cva >>", itemCva)

export type ItemVariants = VariantProps<typeof itemVariants>

export type ItemProps = ComponentProps<typeof ark.div> & ItemVariants

export function Item(props: ItemProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant", "size"])

  return (
    <ark.div
      data-slot="item"
      data-variant={lprops.variant ?? "default"}
      data-size={lprops.size ?? "default"}
      class={cm(
        itemVariants({ variant: lprops.variant, size: lprops.size }),
        lprops.class
      )}
      {...rprops}
    />
  )
}

export const itemMediaCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_item_media_default_cva >>",
      icon: "<< cm_item_media_icon_cva >>",
      image: "<< cm_item_media_image_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const itemMediaVariants = cva("<< cm_item_media_cva >>", itemMediaCva)

export type ItemMediaVariants = VariantProps<typeof itemMediaVariants>

export type ItemMediaProps = ComponentProps<typeof ark.div> & ItemMediaVariants

export function ItemMedia(props: ItemMediaProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.div
      data-slot="item-media"
      data-variant={lprops.variant ?? "default"}
      class={cm(itemMediaVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export const itemContentVariants = cva("<< cm_item_content_cva >>")

export type ItemContentProps = ComponentProps<typeof ark.div>

export function ItemContent(props: ItemContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-content"
      class={cm(itemContentVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export const itemTitleVariants = cva("<< cm_item_title_cva >>")

export type ItemTitleProps = ComponentProps<typeof ark.div>

export function ItemTitle(props: ItemTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-title"
      class={cm(itemTitleVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export const itemDescriptionVariants = cva("<< cm_item_description_cva >>")

export type ItemDescriptionProps = ComponentProps<typeof ark.p>

export function ItemDescription(props: ItemDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.p
      data-slot="item-description"
      class={cm(itemDescriptionVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export const itemActionsVariants = cva("<< cm_item_actions_cva >>")

export type ItemActionsProps = ComponentProps<typeof ark.div>

export function ItemActions(props: ItemActionsProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-actions"
      class={cm(itemActionsVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export const itemHeaderVariants = cva("<< cm_item_header_cva >>")

export type ItemHeaderProps = ComponentProps<typeof ark.div>

export function ItemHeader(props: ItemHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-header"
      class={cm(itemHeaderVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export const itemFooterVariants = cva("<< cm_item_footer_cva >>")

export type ItemFooterProps = ComponentProps<typeof ark.div>

export function ItemFooter(props: ItemFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-footer"
      class={cm(itemFooterVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type ItemGroupProps = ComponentProps<typeof ark.div>

export function ItemGroup(props: ItemGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      role="list"
      data-slot="item-group"
      class={cm(itemGroupVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type ItemSeparatorProps = ComponentProps<typeof Separator>

export function ItemSeparator(props: ItemSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      class={cm(itemSeparatorVariants(), lprops.class)}
      {...rprops}
    />
  )
}
