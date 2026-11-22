import {
  RadioGroup as RadioGroupPrimitive,
  useRadioGroupItemContext,
} from "@ark-ui/solid"
import { children, JSX, Show, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type RadioGroupProps = RadioGroupPrimitive.RootProps

export function RadioGroup(props: RadioGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      class={cm("<< cm_radio_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

function RadioGroupItemIndicator() {
  const item = useRadioGroupItemContext()

  return (
    <Show when={item().checked}>
      <span class="<< cm_radio_group_indicator_cva >>">
        <span class="<< cm_radio_group_indicator_dot_cva >>" />
      </span>
    </Show>
  )
}

export type RadioGroupItemProps = Omit<
  RadioGroupPrimitive.ItemProps,
  "children" | "class" | "classList"
> & {
  /** Applied to the visual control, matching the shadcn `className` target. */
  class?: string
  classList?: JSX.ClassList
  children?: JSX.Element
}

export function RadioGroupItem(props: RadioGroupItemProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "classList",
  ])
  const label = children(() => lprops.children)

  return (
    <RadioGroupPrimitive.Item class="<< cm_radio_group_item_cva >>" {...rprops}>
      <RadioGroupPrimitive.ItemHiddenInput />
      <RadioGroupPrimitive.ItemControl
        class={cm("<< cm_radio_group_item_control_cva >>", lprops.class)}
        classList={lprops.classList}
      >
        <RadioGroupItemIndicator />
      </RadioGroupPrimitive.ItemControl>
      <RadioGroupPrimitive.ItemText class="<< cm_radio_group_item_text_cva >>">
        {label()}
      </RadioGroupPrimitive.ItemText>
    </RadioGroupPrimitive.Item>
  )
}
