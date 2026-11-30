import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const badgeCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-primary text-primary-fg [a]:hover:bg-primary/80",
      secondary: "bg-secondary text-secondary-fg [a]:hover:bg-secondary/80",
      destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
      outline: " text-fg [a]:hover:bg-muted [a]:hover:text-muted-fg",
      ghost: "hover:bg-muted hover:text-muted-fg dark:hover:bg-muted/50",
      link: "text-primary underline-offset-4 hover:underline",
    },
  },
  defaultVariants: { variant: "default" },
})

export const badgeVariants = cva("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", badgeCva)

export type BadgeVariants = VariantProps<typeof badgeVariants>

export type BadgeProps = ComponentProps<typeof ark.span> & BadgeVariants

export function Badge(props: BadgeProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.span
      data-slot="badge"
      class={cm(badgeVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}
