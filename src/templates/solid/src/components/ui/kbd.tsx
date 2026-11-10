import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const kbdVariants = cva(
  "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-fg select-none in-data-[slot=tooltip-content]:bg-bg/20 in-data-[slot=tooltip-content]:text-bg dark:in-data-[slot=tooltip-content]:bg-bg/10 [&_svg:not([class*='size-'])]:size-3"
)

export const kbdGroupVariants = cva("inline-flex items-center gap-1")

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
