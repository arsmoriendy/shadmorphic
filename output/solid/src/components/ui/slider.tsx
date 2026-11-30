import { Slider as SliderPrimitive } from "@ark-ui/solid"
import { For, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type SliderProps = SliderPrimitive.RootProps

export function Slider(props: SliderProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "value",
    "defaultValue",
    "min",
    "max",
    "children",
  ])

  const values = () => {
    const value = lprops.value
    const defaultValue = lprops.defaultValue
    if (Array.isArray(value)) return value
    if (Array.isArray(defaultValue)) return defaultValue
    return [lprops.min ?? 0, lprops.max ?? 100]
  }

  return (
    <SliderPrimitive.Root
      class={cm("data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full", lprops.class)}
      value={lprops.value}
      defaultValue={lprops.defaultValue ?? values()}
      min={lprops.min ?? 0}
      max={lprops.max ?? 100}
      {...rprops}
    >
      <SliderPrimitive.Control class="relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col">
        <SliderPrimitive.Track class="relative grow overflow-hidden rounded-full bg-muted select-none data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1">
          <SliderPrimitive.Range class="bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full" />
        </SliderPrimitive.Track>
        <For each={values()}>
          {(_, index) => (
            <SliderPrimitive.Thumb
              index={index()}
              class="relative block size-3 shrink-0 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
            />
          )}
        </For>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}
