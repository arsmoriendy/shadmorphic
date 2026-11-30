import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Button, ButtonProps } from "#/components/ui/button"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const attachmentCva = defineCvaConfig({
  variants: {
    size: {
      default: "gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
      sm: "gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
      xs: "gap-1.5 rounded-lg text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1",
    },
    orientation: {
      horizontal: "min-w-40 items-center",
      vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30",
    },
  },
  defaultVariants: { size: "default", orientation: "horizontal" },
})

export const attachmentVariants = cva("group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-fg transition-colors focus-within:ring-1 focus-within:ring-ring/50 has-[>a,>button]:hover:bg-muted/50 data-[state=error]:border-destructive/30 data-[state=idle]:border-dashed", attachmentCva)

export type AttachmentVariants = VariantProps<typeof attachmentVariants>

export type AttachmentProps = ComponentProps<typeof ark.div> &
  AttachmentVariants & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }

export function Attachment(props: AttachmentProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "state",
    "size",
    "orientation",
  ])

  return (
    <ark.div
      data-slot="attachment"
      data-state={lprops.state ?? "done"}
      data-size={lprops.size ?? "default"}
      data-orientation={lprops.orientation ?? "horizontal"}
      class={cm(
        attachmentVariants({
          size: lprops.size,
          orientation: lprops.orientation,
        }),
        lprops.class
      )}
      {...rprops}
    />
  )
}

const attachmentMediaCva = defineCvaConfig({
  variants: {
    variant: {
      icon: "",
      image: "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
    },
  },
  defaultVariants: { variant: "icon" },
})

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-fg group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  attachmentMediaCva
)

export type AttachmentMediaVariants = VariantProps<
  typeof attachmentMediaVariants
>

export type AttachmentMediaProps = ComponentProps<typeof ark.div> &
  AttachmentMediaVariants

export function AttachmentMedia(props: AttachmentMediaProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.div
      data-slot="attachment-media"
      data-variant={lprops.variant ?? "icon"}
      class={cm(
        attachmentMediaVariants({ variant: lprops.variant }),
        lprops.class
      )}
      {...rprops}
    />
  )
}

export type AttachmentContentProps = ComponentProps<typeof ark.div>

export function AttachmentContent(props: AttachmentContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="attachment-content"
      class={cm("max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1", lprops.class)}
      {...rprops}
    />
  )
}

export type AttachmentTitleProps = ComponentProps<typeof ark.span>

export function AttachmentTitle(props: AttachmentTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="attachment-title"
      class={cm("block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer", lprops.class)}
      {...rprops}
    />
  )
}

export type AttachmentDescriptionProps = ComponentProps<typeof ark.span>

export function AttachmentDescription(props: AttachmentDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="attachment-description"
      class={cm("mt-0.5 block min-w-0 truncate text-xs text-muted-fg group-data-[state=error]/attachment:text-destructive/80 max-w-full", lprops.class)}
      {...rprops}
    />
  )
}

export type AttachmentActionsProps = ComponentProps<typeof ark.div>

export function AttachmentActions(props: AttachmentActionsProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="attachment-actions"
      class={cm("relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1", lprops.class)}
      {...rprops}
    />
  )
}

export type AttachmentActionProps = ButtonProps

export function AttachmentAction(props: AttachmentActionProps) {
  const [lprops, rprops] = splitProps(props, ["class", "scheme", "size"])

  return (
    <Button
      data-slot="attachment-action"
      scheme={lprops.scheme ?? "ghost"}
      size={lprops.size ?? "icon-xs"}
      class={lprops.class}
      {...rprops}
    />
  )
}

export type AttachmentTriggerProps = ComponentProps<typeof ark.button>

export function AttachmentTrigger(props: AttachmentTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class", "asChild", "type"])

  return (
    <ark.button
      data-slot="attachment-trigger"
      type={lprops.asChild ? lprops.type : (lprops.type ?? "button")}
      class={cm("absolute inset-0 z-10 outline-none", lprops.class)}
      asChild={lprops.asChild}
      {...rprops}
    />
  )
}

export type AttachmentGroupProps = ComponentProps<typeof ark.div>

export function AttachmentGroup(props: AttachmentGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="attachment-group"
      class={cm("flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start", lprops.class)}
      {...rprops}
    />
  )
}
