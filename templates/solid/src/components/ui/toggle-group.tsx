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
        class={cm("<< cm_toggle_group_cva >>", lprops.class)}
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
        "<< cm_toggle_group_item_cva >>",
        toggleVariants({ variant: variant(), size: size() }),
        lprops.class
      )}
      {...rprops}
    />
  )
}
