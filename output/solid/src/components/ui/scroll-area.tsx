import { ScrollArea as ScrollAreaPrimitive } from "@ark-ui/solid"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type ScrollAreaRootProps = ScrollAreaPrimitive.RootProps

export function ScrollAreaRoot(props: ScrollAreaRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ScrollAreaPrimitive.Root
      class={cm("relative", lprops.class)}
      {...rprops}
    />
  )
}

export type ScrollAreaViewportProps = ScrollAreaPrimitive.ViewportProps

export function ScrollAreaViewport(props: ScrollAreaViewportProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ScrollAreaPrimitive.Viewport
      class={cm("size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1", lprops.class)}
      {...rprops}
    />
  )
}

export type ScrollBarProps = ScrollAreaPrimitive.ScrollbarProps

export function ScrollBar(props: ScrollBarProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "children",
    "orientation",
  ])
  const orientation = () => lprops.orientation ?? "vertical"

  return (
    <ScrollAreaPrimitive.Scrollbar
      orientation={orientation()}
      class={cm("flex touch-none p-px transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-l data-[orientation=vertical]:border-l-transparent data-[orientation=vertical]:not-data-[overflow-y]:hidden data-[orientation=horizontal]:not-data-[overflow-x]:hidden", lprops.class)}
      {...rprops}
    >
      <ScrollAreaPrimitive.Thumb class="relative flex-1 rounded-full bg-border" />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export type ScrollAreaProps = ScrollAreaPrimitive.RootProps

function ScrollAreaWrapper(props: ScrollAreaProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children"])

  return (
    <ScrollAreaRoot class={lprops.class} {...rprops}>
      <ScrollAreaViewport>{lprops.children}</ScrollAreaViewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaRoot>
  )
}

export const ScrollArea = Object.assign(ScrollAreaWrapper, {
  ...ScrollAreaPrimitive,
  Root: ScrollAreaRoot,
  Viewport: ScrollAreaViewport,
  ScrollBar,
  Corner: ScrollAreaPrimitive.Corner,
})
