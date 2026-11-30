import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Separator } from "#/components/ui/separator"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const itemCva = defineCvaConfig({
  variants: {
    variant: {
      default: "border-transparent",
      outline: "",
      muted: "border-transparent bg-muted/50",
    },
    size: {
      default: "gap-2.5 px-3 py-2.5",
      sm: "gap-2.5 px-3 py-2.5",
      xs: "gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const itemVariants = cva("group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted", itemCva)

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

const itemMediaCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "[&_svg:not([class*='size-'])]:size-4",
      image: "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
    },
  },
  defaultVariants: { variant: "default" },
})

const itemMediaVariants = cva("flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none", itemMediaCva)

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

export type ItemContentProps = ComponentProps<typeof ark.div>

export function ItemContent(props: ItemContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-content"
      class={cm("flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none", lprops.class)}
      {...rprops}
    />
  )
}

export type ItemTitleProps = ComponentProps<typeof ark.div>

export function ItemTitle(props: ItemTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-title"
      class={cm("line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4", lprops.class)}
      {...rprops}
    />
  )
}

export type ItemDescriptionProps = ComponentProps<typeof ark.p>

export function ItemDescription(props: ItemDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.p
      data-slot="item-description"
      class={cm("line-clamp-2 text-left text-sm leading-normal font-normal text-muted-fg group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", lprops.class)}
      {...rprops}
    />
  )
}

export type ItemActionsProps = ComponentProps<typeof ark.div>

export function ItemActions(props: ItemActionsProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-actions"
      class={cm("flex items-center gap-2", lprops.class)}
      {...rprops}
    />
  )
}

export type ItemHeaderProps = ComponentProps<typeof ark.div>

export function ItemHeader(props: ItemHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-header"
      class={cm("flex basis-full items-center justify-between gap-2", lprops.class)}
      {...rprops}
    />
  )
}

export type ItemFooterProps = ComponentProps<typeof ark.div>

export function ItemFooter(props: ItemFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="item-footer"
      class={cm("flex basis-full items-center justify-between gap-2", lprops.class)}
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
      class={cm("group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2", lprops.class)}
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
      class={cm("my-2", lprops.class)}
      {...rprops}
    />
  )
}
