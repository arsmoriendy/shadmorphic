import { Toggle as TogglePrimitive } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const toggleCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_toggle_cva >>",
      outline: "<< cm_outline_toggle_cva >>",
    },
    size: {
      default: "<< cm_default_toggle_size_cva >>",
      sm: "<< cm_sm_toggle_size_cva >>",
      lg: "<< cm_lg_toggle_size_cva >>",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const toggleVariants = cva("<< cm_toggle_cva >>", toggleCva)

export type ToggleVariants = VariantProps<typeof toggleVariants>

export type ToggleProps = TogglePrimitive.RootProps &
  ToggleVariants & {
    /** Maps to `data-invalid`, matching Ark's invalid state attributes. */
    invalid?: boolean
  }

export function Toggle(props: ToggleProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "variant",
    "size",
    "invalid",
  ])

  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      data-invalid={lprops.invalid ? "" : undefined}
      class={cm(
        toggleVariants({
          variant: lprops.variant,
          size: lprops.size,
        }),
        lprops.class
      )}
      {...rprops}
    />
  )
}
