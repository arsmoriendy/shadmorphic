import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Separator, type SeparatorProps } from "#/components/ui/separator"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const buttonGroupCva = defineCvaConfig({
  variants: {
    orientation: {
      horizontal: "<< cm_horizontal_button_group_cva >>",
      vertical: "<< cm_vertical_button_group_cva >>",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

export const buttonGroupVariants = cva(
  "<< cm_button_group_cva >>",
  buttonGroupCva
)

export const buttonGroupTextVariants = cva("<< cm_button_group_text_cva >>")

export const buttonGroupSeparatorVariants = cva(
  "<< cm_button_group_separator_cva >>"
)

export type ButtonGroupProps = ComponentProps<typeof ark.div> &
  VariantProps<typeof buttonGroupVariants>

export function ButtonGroup(props: ButtonGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class", "orientation"])
  const orientation = () => lprops.orientation ?? "horizontal"

  return (
    <ark.div
      role="group"
      data-slot="button-group"
      data-orientation={orientation()}
      class={cm(
        buttonGroupVariants({ orientation: orientation() }),
        lprops.class
      )}
      {...rprops}
    />
  )
}

export type ButtonGroupTextProps = ComponentProps<typeof ark.div>

export function ButtonGroupText(props: ButtonGroupTextProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="button-group-text"
      class={cm(buttonGroupTextVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type ButtonGroupSeparatorProps = SeparatorProps

export function ButtonGroupSeparator(props: ButtonGroupSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "orientation"])
  const orientation = () => lprops.orientation ?? "vertical"

  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation()}
      class={cm(buttonGroupSeparatorVariants(), lprops.class)}
      {...rprops}
    />
  )
}
