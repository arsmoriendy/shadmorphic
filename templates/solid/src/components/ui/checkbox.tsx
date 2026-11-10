import {
  Checkbox as CheckboxPrimitive,
  useCheckboxContext,
} from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, JSX, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const checkboxRootVariants = cva("<< cm_checkbox_root_cva >>")

export const checkboxControlVariants = cva("<< cm_checkbox_control_cva >>")

export const checkboxLabelVariants = cva("<< cm_checkbox_label_cva >>")

export const checkboxIndicatorVariants = cva("<< cm_checkbox_indicator_cva >>")

export type CheckboxRootProps = ComponentProps<typeof CheckboxPrimitive.Root>

export function CheckboxRoot(props: CheckboxRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      class={cm(checkboxRootVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type CheckboxControlProps = ComponentProps<
  typeof CheckboxPrimitive.Control
>

export function CheckboxControl(props: CheckboxControlProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CheckboxPrimitive.Control
      data-slot="checkbox-control"
      class={cm(checkboxControlVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type CheckboxLabelProps = ComponentProps<typeof CheckboxPrimitive.Label>

export function CheckboxLabel(props: CheckboxLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CheckboxPrimitive.Label
      data-slot="checkbox-label"
      class={cm(checkboxLabelVariants(), lprops.class)}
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
      data-slot="checkbox-indicator"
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
        class={cm(checkboxIndicatorVariants(), lprops.class)}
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
