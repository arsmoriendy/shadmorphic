import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type LabelProps = ComponentProps<typeof ark.label>

export function Label(props: LabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.label
      data-slot="label"
      class={cm("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", lprops.class)}
      {...rprops}
    />
  )
}
