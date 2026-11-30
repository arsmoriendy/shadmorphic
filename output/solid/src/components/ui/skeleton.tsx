import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type SkeletonProps = ComponentProps<typeof ark.div>

export function Skeleton(props: SkeletonProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="skeleton"
      class={cm("animate-pulse rounded-md bg-muted", lprops.class)}
      {...rprops}
    />
  )
}
