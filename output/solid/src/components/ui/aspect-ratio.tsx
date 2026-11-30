import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type AspectRatioProps = ComponentProps<typeof ark.div> & {
  ratio: number
}

export function AspectRatio(props: AspectRatioProps) {
  const [lprops, rprops] = splitProps(props, ["class", "ratio"])

  return (
    <ark.div
      data-slot="aspect-ratio"
      style={{ "--ratio": String(lprops.ratio) }}
      class={cm("relative aspect-(--ratio)", lprops.class)}
      {...rprops}
    />
  )
}
