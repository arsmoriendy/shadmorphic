import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const skeletonVariants = cva("animate-pulse rounded-md bg-muted")

export type SkeletonProps = ComponentProps<typeof ark.div>

export function Skeleton(props: SkeletonProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="skeleton"
      class={cm(skeletonVariants(), lprops.class)}
      {...rprops}
    />
  )
}
