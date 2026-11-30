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
      class={cm("grid w-full gap-2", lprops.class)}
      {...rprops}
    />
  )
}

export type RadioGroupItemRootProps = RadioGroupPrimitive.ItemProps

export function RadioGroupItemRoot(props: RadioGroupItemRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <RadioGroupPrimitive.Item
      class={cm("flex w-fit items-center gap-2 data-[disabled]:cursor-not-allowed", lprops.class)}
      {...rprops}
    />
  )
}

export type RadioGroupItemControlProps = RadioGroupPrimitive.ItemControlProps

export function RadioGroupItemControl(props: RadioGroupItemControlProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <RadioGroupPrimitive.ItemControl
      class={cm("group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:data-[state=unchecked]:border-input after:absolute after:-inset-x-3 after:-inset-y-2 data-[focus-visible]:border-ring data-[focus-visible]:ring-3 data-[focus-visible]:ring-ring/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/20 data-[invalid]:data-[state=checked]:border-primary dark:bg-input/30 dark:data-[invalid]:border-destructive/50 dark:data-[invalid]:ring-destructive/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-fg group-has-[:focus-visible]/field-label:data-[state=checked]:border-primary dark:data-[state=checked]:bg-primary", lprops.class)}
      {...rprops}
    />
  )
}

export function RadioGroupItemIndicator() {
  const item = useRadioGroupItemContext()

  return (
    <Show when={item().checked}>
      <span class="flex size-4 items-center justify-center">
        <span class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-fg" />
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
      class={cm("text-sm font-medium select-none data-[disabled]:opacity-50", lprops.class)}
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
