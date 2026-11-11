import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Button } from "#/components/ui/button"
import { Input } from "#/components/ui/input"
import { Textarea } from "#/components/ui/textarea"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const inputGroupVariants = cva("<< cm_input_group_cva >>")

export const inputGroupAddonCva = defineCvaConfig({
  variants: {
    align: {
      "inline-start": "<< cm_inline_start_input_group_addon_cva >>",
      "inline-end": "<< cm_inline_end_input_group_addon_cva >>",
      "block-start": "<< cm_block_start_input_group_addon_cva >>",
      "block-end": "<< cm_block_end_input_group_addon_cva >>",
    },
  },
  defaultVariants: { align: "inline-start" },
})

export const inputGroupAddonVariants = cva(
  "<< cm_input_group_addon_cva >>",
  inputGroupAddonCva
)

export const inputGroupButtonCva = defineCvaConfig({
  variants: {
    size: {
      xs: "<< cm_xs_input_group_button_cva >>",
      sm: "<< cm_sm_input_group_button_cva >>",
      "icon-xs": "<< cm_icon_xs_input_group_button_cva >>",
      "icon-sm": "<< cm_icon_sm_input_group_button_cva >>",
    },
  },
  defaultVariants: { size: "xs" },
})

export const inputGroupButtonVariants = cva(
  "<< cm_input_group_button_cva >>",
  inputGroupButtonCva
)

export const inputGroupTextVariants = cva("<< cm_input_group_text_cva >>")

export const inputGroupInputVariants = cva("<< cm_input_group_input_cva >>")

export const inputGroupTextareaVariants = cva(
  "<< cm_input_group_textarea_cva >>"
)

export type InputGroupProps = ComponentProps<typeof ark.div>

export function InputGroup(props: InputGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="input-group"
      role="group"
      class={cm(inputGroupVariants(), lprops.class)}
      {...rprops}
    />
  )
}

/** Clicking an addon focuses the control it wraps, unless a button was hit. */
function focusAddonInput(
  event: MouseEvent & { currentTarget: HTMLDivElement }
) {
  const target = event.target as HTMLElement | null

  if (target?.closest("button")) return

  event.currentTarget.parentElement?.querySelector("input")?.focus()
}

export type InputGroupAddonProps = ComponentProps<typeof ark.div> &
  VariantProps<typeof inputGroupAddonVariants>

export function InputGroupAddon(props: InputGroupAddonProps) {
  const [lprops, rprops] = splitProps(props, ["class", "align"])

  const align = () => lprops.align ?? "inline-start"

  return (
    <ark.div
      role="group"
      data-slot="input-group-addon"
      data-align={align()}
      class={cm(inputGroupAddonVariants({ align: align() }), lprops.class)}
      onClick={focusAddonInput}
      {...rprops}
    />
  )
}

export type InputGroupButtonProps = Omit<
  ComponentProps<typeof Button>,
  "size" | "type"
> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset"
  }

export function InputGroupButton(props: InputGroupButtonProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "scheme",
    "size",
    "type",
  ])

  const scheme = () => lprops.scheme ?? "ghost"
  const size = () => lprops.size ?? "xs"

  return (
    <Button
      type={lprops.type ?? "button"}
      data-slot="input-group-button"
      data-size={size()}
      scheme={scheme()}
      class={cm(inputGroupButtonVariants({ size: size() }), lprops.class)}
      {...rprops}
    />
  )
}

export type InputGroupTextProps = ComponentProps<typeof ark.span>

export function InputGroupText(props: InputGroupTextProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="input-group-text"
      class={cm(inputGroupTextVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type InputGroupInputProps = ComponentProps<typeof Input>

export function InputGroupInput(props: InputGroupInputProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Input
      data-slot="input-group-control"
      class={cm(inputGroupInputVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type InputGroupTextareaProps = ComponentProps<typeof Textarea>

export function InputGroupTextarea(props: InputGroupTextareaProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Textarea
      data-slot="input-group-control"
      class={cm(inputGroupTextareaVariants(), lprops.class)}
      {...rprops}
    />
  )
}
