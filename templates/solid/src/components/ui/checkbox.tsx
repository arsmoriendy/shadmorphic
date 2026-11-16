import {
  Checkbox as CheckboxPrimitive,
  useCheckboxContext,
} from "@ark-ui/solid"
import { ComponentProps, JSX, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type CheckboxRootProps = CheckboxPrimitive.RootProps

export function CheckboxRoot(props: CheckboxRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CheckboxPrimitive.Root
      class={cm("<< cm_checkbox_root_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CheckboxControlProps = CheckboxPrimitive.ControlProps

export function CheckboxControl(props: CheckboxControlProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CheckboxPrimitive.Control
      class={cm("<< cm_checkbox_control_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CheckboxLabelProps = CheckboxPrimitive.LabelProps

export function CheckboxLabel(props: CheckboxLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CheckboxPrimitive.Label
      class={cm("<< cm_checkbox_label_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CheckboxHiddenInputProps = ComponentProps<
  typeof CheckboxPrimitive.HiddenInput
>

export const CheckboxHiddenInput = CheckboxPrimitive.HiddenInput

export type CheckboxIndicatorProps = ComponentProps<"svg">

export function CheckboxIndicator(props: CheckboxIndicatorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children"])
  const checkbox = useCheckboxContext()

  return (
    <CheckboxPrimitive.Indicator
      indeterminate={checkbox().indeterminate}
      class="grid place-content-center text-current transition-none"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        {...rprops}
        class={cm("<< cm_checkbox_indicator_cva >>", lprops.class)}
      >
        {lprops.children ??
          (checkbox().indeterminate ? (
            <path d="M5 12h14" />
          ) : (
            <path d="M20 6 9 17l-5-5" />
          ))}
      </svg>
    </CheckboxPrimitive.Indicator>
  )
}

export type CheckboxProps = Omit<
  CheckboxRootProps,
  "children" | "class" | "classList"
> & {
  /** Applied to the visual control, matching the shadcn `className` target. */
  class?: string
  classList?: JSX.ClassList
}

function CheckboxField(props: CheckboxProps) {
  const [lprops, rprops] = splitProps(props, ["class", "classList"])

  return (
    <CheckboxRoot {...rprops}>
      <CheckboxControl class={lprops.class} classList={lprops.classList}>
        <CheckboxIndicator />
      </CheckboxControl>
      <CheckboxHiddenInput />
    </CheckboxRoot>
  )
}

export const Checkbox = Object.assign(CheckboxField, {
  Root: CheckboxRoot,
  Control: CheckboxControl,
  Indicator: CheckboxIndicator,
  Label: CheckboxLabel,
  HiddenInput: CheckboxHiddenInput,
})
