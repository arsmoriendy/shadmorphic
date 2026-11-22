import { Avatar as AvatarPrimitive, ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type AvatarProps = AvatarPrimitive.RootProps & {
  size?: "default" | "sm" | "lg"
}

export function Avatar(props: AvatarProps) {
  const [lprops, rprops] = splitProps(props, ["class", "size"])

  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={lprops.size ?? "default"}
      class={cm("<< cm_avatar_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AvatarImageProps = AvatarPrimitive.ImageProps

export function AvatarImage(props: AvatarImageProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      class={cm("<< cm_avatar_image_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AvatarFallbackProps = AvatarPrimitive.FallbackProps

export function AvatarFallback(props: AvatarFallbackProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      class={cm("<< cm_avatar_fallback_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AvatarBadgeProps = ComponentProps<typeof ark.span>

export function AvatarBadge(props: AvatarBadgeProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="avatar-badge"
      class={cm("<< cm_avatar_badge_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AvatarGroupProps = ComponentProps<typeof ark.div>

export function AvatarGroup(props: AvatarGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="avatar-group"
      class={cm("<< cm_avatar_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AvatarGroupCountProps = ComponentProps<typeof ark.div>

export function AvatarGroupCount(props: AvatarGroupCountProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="avatar-group-count"
      class={cm("<< cm_avatar_group_count_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
