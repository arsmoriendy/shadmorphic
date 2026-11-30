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
      class={cm("group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after: after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten", lprops.class)}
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
      class={cm("aspect-square size-full rounded-full object-cover", lprops.class)}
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
      class={cm("flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-fg group-data-[size=sm]/avatar:text-xs", lprops.class)}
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
      class={cm("absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-fg bg-blend-color ring-2 ring-bg select-none group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2 group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2", lprops.class)}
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
      class={cm("group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-bg", lprops.class)}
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
      class={cm("relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-fg ring-2 ring-bg group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3", lprops.class)}
      {...rprops}
    />
  )
}
