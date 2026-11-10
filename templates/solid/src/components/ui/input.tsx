import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const inputVariants = cva("<< cm_input_cva >>")

export type InputProps = ComponentProps<typeof ark.input> & {
  /** Maps to `data-invalid`, matching Ark's invalid state attributes. */
  invalid?: boolean
}

export function Input(props: InputProps) {
  const [lprops, rprops] = splitProps(props, ["class", "invalid"])

  return (
    <ark.input
      data-slot="input"
      data-invalid={lprops.invalid ? "" : undefined}
      class={cm(inputVariants(), lprops.class)}
      {...rprops}
    />
  )
}
