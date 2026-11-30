import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Separator, type SeparatorProps } from "#/components/ui/separator"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const buttonGroupCva = defineCvaConfig({
  variants: {
    orientation: {
      horizontal: "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
      vertical: "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

export const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  buttonGroupCva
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
      class={cm("flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", lprops.class)}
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
      class={cm("relative self-stretch bg-input data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:h-auto", lprops.class)}
      {...rprops}
    />
  )
}
