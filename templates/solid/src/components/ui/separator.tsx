import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const separatorVariants = cva("<< cm_separator_cva >>")

export type SeparatorProps = ComponentProps<typeof ark.div> & {
  orientation?: "horizontal" | "vertical"
}

export function Separator(props: SeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "orientation"])
  const orientation = () => lprops.orientation ?? "horizontal"

  return (
    <ark.div
      data-slot="separator"
      data-orientation={orientation()}
      role="separator"
      aria-orientation={orientation()}
      class={cm(separatorVariants(), lprops.class)}
      {...rprops}
    />
  )
}
