import {
  Checkbox as CheckboxPrimitive,
  useCheckboxContext,
} from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, JSX, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const checkboxRootVariants = cva(
  "group/checkbox relative inline-flex items-center gap-2 align-top data-[disabled]:cursor-not-allowed"
)

export const checkboxControlVariants = cva(
  "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[focus-visible]:border-ring data-[focus-visible]:ring-3 data-[focus-visible]:ring-ring/50 data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-fg group-has-[:focus-visible]/field-label:data-[state=checked]:border-primary data-[invalid]:data-[state=checked]:border-primary group-has-[:focus-visible]/field-label:data-[state=indeterminate]:border-input group-has-[:focus-visible]/field-label:data-[state=unchecked]:border-input dark:bg-input/30 dark:data-[state=checked]:bg-primary"
)

export const checkboxLabelVariants = cva(
  "text-sm font-medium select-none group-data-[disabled]/checkbox:opacity-50"
)

export const checkboxIndicatorVariants = cva("size-3.5")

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
