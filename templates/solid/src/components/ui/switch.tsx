import { Switch as SwitchPrimitive } from "@ark-ui/solid"
import { JSX, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type SwitchProps = Omit<
  SwitchPrimitive.RootProps,
  "children" | "class" | "classList"
> & {
  /** Applied to the visual track, matching the shadcn `className` target. */
  class?: string
  classList?: JSX.ClassList
  size?: "sm" | "default"
}

export function Switch(props: SwitchProps) {
  const [lprops, rprops] = splitProps(props, ["class", "classList", "size"])

  return (
    <SwitchPrimitive.Root {...rprops}>
      <SwitchPrimitive.Control
        data-size={lprops.size ?? "default"}
        class={cm("<< cm_switch_control_cva >>", lprops.class)}
        classList={lprops.classList}
      >
        <SwitchPrimitive.Thumb class="<< cm_switch_thumb_cva >>" />
      </SwitchPrimitive.Control>
      <SwitchPrimitive.HiddenInput />
    </SwitchPrimitive.Root>
  )
}
