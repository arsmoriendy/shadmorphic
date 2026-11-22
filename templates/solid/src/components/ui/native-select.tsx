import { ark } from "@ark-ui/solid"
import { ComponentProps, JSX, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type NativeSelectProps = Omit<
  ComponentProps<typeof ark.select>,
  "class" | "classList" | "size"
> & {
  /** Applied to the wrapper, matching shadcn's `className` target. */
  class?: string
  classList?: JSX.ClassList
  size?: "sm" | "default"
  /** Maps to `data-invalid` on the select. */
  invalid?: boolean
}

export function NativeSelect(props: NativeSelectProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "classList",
    "size",
    "invalid",
  ])
  const size = () => lprops.size ?? "default"

  return (
    <ark.div
      data-slot="native-select-wrapper"
      data-size={size()}
      class={cm("<< cm_native_select_wrapper_cva >>", lprops.class)}
      classList={lprops.classList}
    >
      <ark.select
        data-slot="native-select"
        data-size={size()}
        data-invalid={lprops.invalid ? "" : undefined}
        class="<< cm_native_select_cva >>"
        {...rprops}
      />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        data-slot="native-select-icon"
        class="<< cm_native_select_icon_cva >>"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </ark.div>
  )
}

export type NativeSelectOptionProps = ComponentProps<typeof ark.option>

export function NativeSelectOption(props: NativeSelectOptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.option
      data-slot="native-select-option"
      class={cm("<< cm_native_select_option_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type NativeSelectOptGroupProps = ComponentProps<typeof ark.optgroup>

export function NativeSelectOptGroup(props: NativeSelectOptGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.optgroup
      data-slot="native-select-optgroup"
      class={cm("<< cm_native_select_optgroup_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
