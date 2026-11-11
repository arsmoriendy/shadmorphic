import { cva, VariantProps } from "class-variance-authority"
import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const buttonCva = defineCvaConfig({
  variants: {
    morph: {
      true: "<< cm_morph_button_cva >>",
    },
    scheme: {
      primary: "<< cm_primary_button_cva >>",
      outline: "<< cm_outline_button_cva >>",
      secondary: "<< cm_secondary_button_cva >>",
      ghost: "<< cm_ghost_button_cva >>",
      destructive: "<< cm_destructive_button_cva >>",
      link: "<< cm_link_button_cva >>",
    },
    size: {
      "2xs": "<< cm_2xs_button_cva >>",
      xs: "<< cm_xs_button_cva >>",
      sm: "<< cm_sm_button_cva >>",
      md: "<< cm_md_button_cva >>",
      lg: "<< cm_lg_button_cva >>",
      xl: "<< cm_xl_button_cva >>",
      "2xl": "<< cm_2xl_button_cva >>",

      icon: "<< cm_icon_button_cva >>",
      "icon-xs": "<< cm_icon_xs_button_cva >>",
      "icon-sm": "<< cm_icon_sm_button_cva >>",
      "icon-lg": "<< cm_icon_lg_button_cva >>",
    },
  },
  defaultVariants: { morph: false, scheme: "primary", size: "md" },
})

export const buttonVariants = cva("<< cm_button_cva >>", buttonCva)

export type ButtonVariants = VariantProps<typeof buttonVariants>

export type ButtonProps = ComponentProps<typeof ark.button> &
  ButtonVariants & {}

export function Button(props: ButtonProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "morph",
    "scheme",
    "size",
  ])

  return (
    <button
      data-slot="button"
      class={cm(
        buttonVariants({
          morph: lprops.morph,
          scheme: lprops.scheme,
          size: lprops.size,
        }),
        lprops.class
      )}
      {...rprops}
    />
  )
}
