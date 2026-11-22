import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const badgeCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_badge_cva >>",
      secondary: "<< cm_secondary_badge_cva >>",
      destructive: "<< cm_destructive_badge_cva >>",
      outline: "<< cm_outline_badge_cva >>",
      ghost: "<< cm_ghost_badge_cva >>",
      link: "<< cm_link_badge_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const badgeVariants = cva("<< cm_badge_cva >>", badgeCva)

export type BadgeVariants = VariantProps<typeof badgeVariants>

export type BadgeProps = ComponentProps<typeof ark.span> & BadgeVariants

export function Badge(props: BadgeProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.span
      data-slot="badge"
      class={cm(
        badgeVariants({ variant: lprops.variant }),
        lprops.class
      )}
      {...rprops}
    />
  )
}
