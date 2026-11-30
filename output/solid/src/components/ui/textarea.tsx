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
      class={cm("flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-fg focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:data-[invalid]:border-destructive/50 dark:data-[invalid]:ring-destructive/40", lprops.class)}
      {...rprops}
    />
  )
}
