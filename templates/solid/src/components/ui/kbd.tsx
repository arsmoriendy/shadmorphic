import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type KbdProps = ComponentProps<typeof ark.kbd>

export function Kbd(props: KbdProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.kbd
      data-slot="kbd"
      class={cm("<< cm_kbd_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type KbdGroupProps = ComponentProps<typeof ark.kbd>

export function KbdGroup(props: KbdGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.kbd
      data-slot="kbd-group"
      class={cm("<< cm_kbd_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
