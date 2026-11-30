import { Splitter as SplitterPrimitive } from "@ark-ui/solid"
import { Show, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type ResizablePanelGroupProps = SplitterPrimitive.RootProps

export function ResizablePanelGroup(props: ResizablePanelGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <SplitterPrimitive.Root
      data-slot="resizable-panel-group"
      class={cm("flex h-full w-full data-[orientation=vertical]:flex-col", lprops.class)}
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
      class={cm("relative flex w-px items-center justify-center bg-border ring-offset-bg after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90", lprops.class)}
      {...rprops}
    >
      <Show when={lprops.withHandle}>
        <SplitterPrimitive.ResizeTriggerIndicator
          class="z-10 flex h-6 w-1 shrink-0 rounded-lg bg-border"
        />
      </Show>
    </SplitterPrimitive.ResizeTrigger>
  )
}
