import { Splitter as SplitterPrimitive } from "@ark-ui/solid"
import { Show, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type ResizablePanelGroupProps = SplitterPrimitive.RootProps

export function ResizablePanelGroup(props: ResizablePanelGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <SplitterPrimitive.Root
      data-slot="resizable-panel-group"
      class={cm("<< cm_resizable_panel_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ResizablePanelProps = SplitterPrimitive.PanelProps

export function ResizablePanel(props: ResizablePanelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <SplitterPrimitive.Panel
      data-slot="resizable-panel"
      class={lprops.class}
      {...rprops}
    />
  )
}

export type ResizableHandleProps = SplitterPrimitive.ResizeTriggerProps & {
  withHandle?: boolean
}

export function ResizableHandle(props: ResizableHandleProps) {
  const [lprops, rprops] = splitProps(props, ["class", "withHandle"])

  return (
    <SplitterPrimitive.ResizeTrigger
      data-slot="resizable-handle"
      class={cm("<< cm_resizable_handle_cva >>", lprops.class)}
      {...rprops}
    >
      <Show when={lprops.withHandle}>
        <SplitterPrimitive.ResizeTriggerIndicator
          class="<< cm_resizable_handle_indicator_cva >>"
        />
      </Show>
    </SplitterPrimitive.ResizeTrigger>
  )
}
