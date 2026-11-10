import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const labelVariants = cva("<< cm_label_cva >>")

export type LabelProps = ComponentProps<typeof ark.label>

export function Label(props: LabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.label
      data-slot="label"
      class={cm(labelVariants(), lprops.class)}
      {...rprops}
    />
  )
}
