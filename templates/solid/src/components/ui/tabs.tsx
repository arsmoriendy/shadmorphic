import { Tabs as TabsPrimitive } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const tabsListCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_tabs_list_cva >>",
      line: "<< cm_line_tabs_list_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const tabsListVariants = cva("<< cm_tabs_list_cva >>", tabsListCva)

export type TabsRootProps = TabsPrimitive.RootProps

export function TabsRoot(props: TabsRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Root
      class={cm("<< cm_tabs_root_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsRootProviderProps = TabsPrimitive.RootProviderProps

export function TabsRootProvider(props: TabsRootProviderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.RootProvider
      class={cm("<< cm_tabs_root_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsListProps = TabsPrimitive.ListProps &
  VariantProps<typeof tabsListVariants>

export function TabsList(props: TabsListProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <TabsPrimitive.List
      data-variant={lprops.variant ?? "default"}
      class={cm(tabsListVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsTriggerProps = TabsPrimitive.TriggerProps

export function TabsTrigger(props: TabsTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Trigger
      class={cm("<< cm_tabs_trigger_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsContentProps = TabsPrimitive.ContentProps

export function TabsContent(props: TabsContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Content
      class={cm("<< cm_tabs_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsIndicatorProps = TabsPrimitive.IndicatorProps

export function TabsIndicator(props: TabsIndicatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Indicator
      class={cm("<< cm_tabs_indicator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsContextProps = TabsPrimitive.ContextProps

export const TabsContext = TabsPrimitive.Context
