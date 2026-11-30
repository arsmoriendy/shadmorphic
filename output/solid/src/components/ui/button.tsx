import { cva, VariantProps } from "class-variance-authority"
import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const buttonCva = defineCvaConfig({
  variants: {
    morph: {
      true: "bg-linear-to-t from-bg/20 dark:from-bg/30 bg-origin-border ring-offset-bg bg-no-repeat to-transparent shadow-[inset_0_-1px_0_0_color-mix(in_oklab,var(--bg)_20%,transparent)]",
    },
    scheme: {
      primary: "bg-primary text-primary-fg hover:bg-primary/80",
      outline: " bg-bg hover:bg-muted hover:text-fg aria-expanded:bg-muted aria-expanded:text-fg dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-fg hover:bg-[color-mix(in_oklch,var(--secondary),var(--fg)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-fg",
      ghost: "hover:bg-muted hover:text-fg aria-expanded:bg-muted aria-expanded:text-fg dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline",
    },
    size: {
      "2xs": "h-5 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      md: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xl: "h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      "2xl": "h-11 gap-1.5 px-4 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",

      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9",
    },
  },
  defaultVariants: { morph: false, scheme: "primary", size: "md" },
})

export const buttonVariants = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", buttonCva)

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
