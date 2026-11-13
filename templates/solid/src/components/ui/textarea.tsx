import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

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
      class={cm("<< cm_textarea_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
