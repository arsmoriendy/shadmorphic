import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const textareaVariants = cva("<< cm_textarea_cva >>")

export type TextareaProps = ComponentProps<typeof ark.textarea> & {
  /** Maps to `data-invalid`, matching Ark's invalid state attributes. */
  invalid?: boolean
}

export function Textarea(props: TextareaProps) {
  const [lprops, rprops] = splitProps(props, ["class", "invalid"])

  return (
    <ark.textarea
      data-slot="textarea"
      data-invalid={lprops.invalid ? "" : undefined}
      class={cm(textareaVariants(), lprops.class)}
      {...rprops}
    />
  )
}
