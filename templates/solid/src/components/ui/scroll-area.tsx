import { ScrollArea as ScrollAreaPrimitive } from "@ark-ui/solid"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type ScrollAreaRootProps = ScrollAreaPrimitive.RootProps

export function ScrollAreaRoot(props: ScrollAreaRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ScrollAreaPrimitive.Root
      class={cm("<< cm_scroll_area_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ScrollAreaViewportProps = ScrollAreaPrimitive.ViewportProps

export function ScrollAreaViewport(props: ScrollAreaViewportProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ScrollAreaPrimitive.Viewport
      class={cm("<< cm_scroll_area_viewport_cva >>", lprops.class)}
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
      class={cm("<< cm_scroll_bar_cva >>", lprops.class)}
      {...rprops}
    >
      <ScrollAreaPrimitive.Thumb class="<< cm_scroll_bar_thumb_cva >>" />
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
