import { ToggleGroup as ToggleGroupPrimitive } from "@ark-ui/solid"
import { Accessor, createContext, splitProps, useContext } from "solid-js"
import { toggleVariants, type ToggleVariants } from "#/components/ui/toggle"
import { cm } from "#/utils/cm"

type ToggleGroupContextValue = {
  variant: Accessor<ToggleVariants["variant"] | undefined>
  size: Accessor<ToggleVariants["size"] | undefined>
  spacing: Accessor<number>
  orientation: Accessor<"horizontal" | "vertical">
}

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  variant: () => undefined,
  size: () => undefined,
  spacing: () => 2,
  orientation: () => "horizontal" as const,
})

export type ToggleGroupProps = ToggleGroupPrimitive.RootProps &
  ToggleVariants & {
    spacing?: number
  }

export function ToggleGroup(props: ToggleGroupProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "variant",
    "size",
    "spacing",
    "orientation",
  ])
  const spacing = () => lprops.spacing ?? 2
  const orientation = () => lprops.orientation ?? "horizontal"
  const context: ToggleGroupContextValue = {
    variant: () => lprops.variant,
    size: () => lprops.size,
    spacing,
    orientation,
  }

  return (
    <ToggleGroupContext.Provider value={context}>
      <ToggleGroupPrimitive.Root
        data-slot="toggle-group"
        data-variant={lprops.variant}
        data-size={lprops.size}
        data-spacing={spacing()}
        style={{ "--gap": String(spacing()) }}
        orientation={orientation()}
        class={cm("group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch", lprops.class)}
        {...rprops}
      />
    </ToggleGroupContext.Provider>
  )
}

export type ToggleGroupItemProps = ToggleGroupPrimitive.ItemProps &
  ToggleVariants

export function ToggleGroupItem(props: ToggleGroupItemProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant", "size"])
  const context = useContext(ToggleGroupContext)
  const variant = () => context.variant() ?? lprops.variant ?? "default"
  const size = () => context.size() ?? lprops.size ?? "default"

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={variant()}
      data-size={size()}
      data-spacing={context.spacing()}
      class={cm(
        "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({ variant: variant(), size: size() }),
        lprops.class
      )}
      {...rprops}
    />
  )
}
