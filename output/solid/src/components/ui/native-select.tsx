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
      class={cm("group/native-select relative w-fit has-[select:disabled]:opacity-50", lprops.class)}
      classList={lprops.classList}
    >
      <ark.select
        data-slot="native-select"
        data-size={size()}
        data-invalid={lprops.invalid ? "" : undefined}
        class="h-8 w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pr-8 pl-2.5 text-sm transition-colors outline-none select-none selection:bg-primary selection:text-primary-fg placeholder:text-muted-fg focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/20 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-[size=sm]:py-0.5 dark:bg-input/30 dark:hover:bg-input/50 dark:data-[invalid]:border-destructive/50 dark:data-[invalid]:ring-destructive/40"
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
        class="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-fg select-none"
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
      class={cm("bg-[Canvas] text-[CanvasText]", lprops.class)}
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
      class={cm("bg-[Canvas] text-[CanvasText]", lprops.class)}
      {...rprops}
    />
  )
}
