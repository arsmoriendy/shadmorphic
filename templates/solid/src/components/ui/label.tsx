import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type LabelProps = ComponentProps<typeof ark.label>

export function Label(props: LabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.label
      data-slot="label"
      class={cm("<< cm_label_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
