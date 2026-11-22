import {
  RadioGroup as RadioGroupPrimitive,
  useRadioGroupItemContext,
} from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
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

export type RadioGroupItemRootProps = RadioGroupPrimitive.ItemProps

export function RadioGroupItemRoot(props: RadioGroupItemRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <RadioGroupPrimitive.Item
      class={cm("<< cm_radio_group_item_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type RadioGroupItemControlProps = RadioGroupPrimitive.ItemControlProps

export function RadioGroupItemControl(props: RadioGroupItemControlProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <RadioGroupPrimitive.ItemControl
      class={cm("<< cm_radio_group_item_control_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export function RadioGroupItemIndicator() {
  const item = useRadioGroupItemContext()

  return (
    <Show when={item().checked}>
      <span class="<< cm_radio_group_indicator_cva >>">
        <span class="<< cm_radio_group_indicator_dot_cva >>" />
      </span>
    </Show>
  )
}

export type RadioGroupItemHiddenInputProps = ComponentProps<
  typeof RadioGroupPrimitive.ItemHiddenInput
>

export const RadioGroupItemHiddenInput = RadioGroupPrimitive.ItemHiddenInput

export type RadioGroupItemTextProps = RadioGroupPrimitive.ItemTextProps

export function RadioGroupItemText(props: RadioGroupItemTextProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <RadioGroupPrimitive.ItemText
      class={cm("<< cm_radio_group_item_text_cva >>", lprops.class)}
      {...rprops}
    />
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

function RadioGroupItemField(props: RadioGroupItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "classList"])
  const label = children(() => lprops.children)

  return (
    <RadioGroupItemRoot {...rprops}>
      <RadioGroupItemHiddenInput />
      <RadioGroupItemControl class={lprops.class} classList={lprops.classList}>
        <RadioGroupItemIndicator />
      </RadioGroupItemControl>
      <RadioGroupItemText>{label()}</RadioGroupItemText>
    </RadioGroupItemRoot>
  )
}

export const RadioGroupItem = Object.assign(RadioGroupItemField, {
  Root: RadioGroupItemRoot,
  Control: RadioGroupItemControl,
  Indicator: RadioGroupItemIndicator,
  HiddenInput: RadioGroupItemHiddenInput,
  Text: RadioGroupItemText,
})
