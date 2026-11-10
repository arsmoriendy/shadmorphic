import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const kbdVariants = cva("<< cm_kbd_cva >>")

export const kbdGroupVariants = cva("<< cm_kbd_group_cva >>")

export type KbdProps = ComponentProps<typeof ark.kbd>

export function Kbd(props: KbdProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.kbd
      data-slot="kbd"
      class={cm(kbdVariants(), lprops.class)}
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
      class={cm(kbdGroupVariants(), lprops.class)}
      {...rprops}
    />
  )
}
