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
      class={cm("<< cm_slider_cva >>", lprops.class)}
      value={lprops.value}
      defaultValue={lprops.defaultValue ?? values()}
      min={lprops.min ?? 0}
      max={lprops.max ?? 100}
      {...rprops}
    >
      <SliderPrimitive.Control class="<< cm_slider_control_cva >>">
        <SliderPrimitive.Track class="<< cm_slider_track_cva >>">
          <SliderPrimitive.Range class="<< cm_slider_range_cva >>" />
        </SliderPrimitive.Track>
        <For each={values()}>
          {(_, index) => (
            <SliderPrimitive.Thumb
              index={index()}
              class="<< cm_slider_thumb_cva >>"
            />
          )}
        </For>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}
