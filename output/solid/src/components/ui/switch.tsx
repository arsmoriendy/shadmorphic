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
        class={cm("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 data-[focus-visible]:border-ring data-[focus-visible]:ring-3 data-[focus-visible]:ring-ring/50 data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:data-[invalid]:border-destructive/50 dark:data-[invalid]:ring-destructive/40 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50", lprops.class)}
        classList={lprops.classList}
      >
        <SwitchPrimitive.Thumb class="pointer-events-none block rounded-full bg-bg ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-[state=checked]:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-[state=checked]:translate-x-[calc(100%-2px)] dark:data-[state=checked]:bg-primary-fg group-data-[size=default]/switch:data-[state=unchecked]:translate-x-0 group-data-[size=sm]/switch:data-[state=unchecked]:translate-x-0 dark:data-[state=unchecked]:bg-fg" />
      </SwitchPrimitive.Control>
      <SwitchPrimitive.HiddenInput />
    </SwitchPrimitive.Root>
  )
}
