import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { ark } from "@ark-ui/solid"

export const spinnerVariants = cva("<< cm_spinner_cva >>")

export type SpinnerProps = ComponentProps<typeof ark.svg>

export function Spinner(props: SpinnerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class={cm(spinnerVariants(), lprops.class)}
      {...rprops}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </ark.svg>
  )
}
