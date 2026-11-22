import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type MessageGroupProps = ComponentProps<typeof ark.div>

export function MessageGroup(props: MessageGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="message-group"
      class={cm("<< cm_message_group_cva >>", lprops.class)}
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
      class={cm("<< cm_message_cva >>", lprops.class)}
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
      class={cm("<< cm_message_avatar_cva >>", lprops.class)}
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
      class={cm("<< cm_message_content_cva >>", lprops.class)}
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
      class={cm("<< cm_message_header_cva >>", lprops.class)}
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
      class={cm("<< cm_message_footer_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
