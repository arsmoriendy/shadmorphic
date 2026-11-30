import { Toggle as TogglePrimitive } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const toggleCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border border-input bg-transparent hover:bg-muted",
    },
    size: {
      default: "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      sm: "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const toggleVariants = cva("group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-fg focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[invalid]:border-destructive data-[invalid]:ring-destructive/20 aria-pressed:bg-muted data-[state=on]:bg-muted dark:data-[invalid]:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", toggleCva)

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
