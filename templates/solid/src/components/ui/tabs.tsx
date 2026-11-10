import { Tabs as TabsPrimitive } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const tabsRootVariants = cva("<< cm_tabs_root_cva >>")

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

export const tabsTriggerVariants = cva("<< cm_tabs_trigger_cva >>")

export const tabsContentVariants = cva("<< cm_tabs_content_cva >>")

export const tabsIndicatorVariants = cva("<< cm_tabs_indicator_cva >>")

export type TabsRootProps = ComponentProps<typeof TabsPrimitive.Root>

export function TabsRoot(props: TabsRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      class={cm(tabsRootVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsRootProviderProps = ComponentProps<
  typeof TabsPrimitive.RootProvider
>

export function TabsRootProvider(props: TabsRootProviderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.RootProvider
      data-slot="tabs"
      class={cm(tabsRootVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsListProps = ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>

export function TabsList(props: TabsListProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={lprops.variant ?? "default"}
      class={cm(tabsListVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsTriggerProps = ComponentProps<typeof TabsPrimitive.Trigger>

export function TabsTrigger(props: TabsTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      class={cm(tabsTriggerVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsContentProps = ComponentProps<typeof TabsPrimitive.Content>

export function TabsContent(props: TabsContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      class={cm(tabsContentVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsIndicatorProps = ComponentProps<typeof TabsPrimitive.Indicator>

export function TabsIndicator(props: TabsIndicatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Indicator
      data-slot="tabs-indicator"
      class={cm(tabsIndicatorVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TabsContextProps = ComponentProps<typeof TabsPrimitive.Context>

export const TabsContext = TabsPrimitive.Context
