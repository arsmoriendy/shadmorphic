import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Button, ButtonProps } from "#/components/ui/button"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const attachmentCva = defineCvaConfig({
  variants: {
    size: {
      default: "<< cm_default_attachment_cva >>",
      sm: "<< cm_sm_attachment_cva >>",
      xs: "<< cm_xs_attachment_cva >>",
    },
    orientation: {
      horizontal: "<< cm_horizontal_attachment_cva >>",
      vertical: "<< cm_vertical_attachment_cva >>",
    },
  },
  defaultVariants: { size: "default", orientation: "horizontal" },
})

export const attachmentVariants = cva("<< cm_attachment_cva >>", attachmentCva)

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
      icon: "<< cm_icon_attachment_media_cva >>",
      image: "<< cm_image_attachment_media_cva >>",
    },
  },
  defaultVariants: { variant: "icon" },
})

const attachmentMediaVariants = cva(
  "<< cm_attachment_media_cva >>",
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
      class={cm("<< cm_attachment_content_cva >>", lprops.class)}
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
      class={cm("<< cm_attachment_title_cva >>", lprops.class)}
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
      class={cm("<< cm_attachment_description_cva >>", lprops.class)}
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
      class={cm("<< cm_attachment_actions_cva >>", lprops.class)}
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
      class={cm("<< cm_attachment_trigger_cva >>", lprops.class)}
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
      class={cm("<< cm_attachment_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
