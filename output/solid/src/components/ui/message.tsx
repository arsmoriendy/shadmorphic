import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type MessageGroupProps = ComponentProps<typeof ark.div>

export function MessageGroup(props: MessageGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="message-group"
      class={cm("flex min-w-0 flex-col gap-2", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageProps = ComponentProps<typeof ark.div> & {
  align?: "start" | "end"
}

export function Message(props: MessageProps) {
  const [lprops, rprops] = splitProps(props, ["class", "align"])

  return (
    <ark.div
      data-slot="message"
      data-align={lprops.align ?? "start"}
      class={cm("group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageAvatarProps = ComponentProps<typeof ark.div>

export function MessageAvatar(props: MessageAvatarProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="message-avatar"
      class={cm("flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted group-has-data-[slot=message-footer]/message:-translate-y-8", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageContentProps = ComponentProps<typeof ark.div>

export function MessageContent(props: MessageContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="message-content"
      class={cm("flex w-full min-w-0 flex-col gap-2.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageHeaderProps = ComponentProps<typeof ark.div>

export function MessageHeader(props: MessageHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="message-header"
      class={cm("flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-fg group-has-data-[variant=ghost]/message:px-0", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageFooterProps = ComponentProps<typeof ark.div>

export function MessageFooter(props: MessageFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="message-footer"
      class={cm("flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-fg group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end", lprops.class)}
      {...rprops}
    />
  )
}
