import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const emptyMediaCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-fg [&_svg:not([class*='size-'])]:size-4",
    },
  },
  defaultVariants: { variant: "default" },
})

export const emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", emptyMediaCva)

export type EmptyMediaVariants = VariantProps<typeof emptyMediaVariants>

export type EmptyProps = ComponentProps<typeof ark.div>

export function Empty(props: EmptyProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="empty"
      class={cm("flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance", lprops.class)}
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
      class={cm("flex max-w-sm flex-col items-center gap-2", lprops.class)}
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
      class={cm("font-heading text-sm font-medium tracking-tight", lprops.class)}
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
      class={cm("text-sm/relaxed text-muted-fg [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", lprops.class)}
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
      class={cm("flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance", lprops.class)}
      {...rprops}
    />
  )
}
