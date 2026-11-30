import { Tabs as TabsPrimitive } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const tabsListCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-muted p-[3px] rounded-lg",
      line: "gap-1 rounded-none",
    },
  },
  defaultVariants: { variant: "default" },
})

export const tabsListVariants = cva("group/tabs-list relative isolate inline-flex w-fit items-center justify-center text-muted-fg data-[orientation=horizontal]:h-8 data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col", tabsListCva)

export type TabsRootProps = TabsPrimitive.RootProps

export function TabsRoot(props: TabsRootProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Root
      class={cm("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsRootProviderProps = TabsPrimitive.RootProviderProps

export function TabsRootProvider(props: TabsRootProviderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.RootProvider
      class={cm("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", lprops.class)}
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
      class={cm("inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-fg/60 transition-all hover:text-fg has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 data-[selected='']:text-fg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[focus-visible]:border-ring data-[focus-visible]:ring-[3px] data-[focus-visible]:ring-ring/50 data-[focus-visible]:outline-1 data-[focus-visible]:outline-ring data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start dark:text-muted-fg dark:hover:text-fg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsContentProps = TabsPrimitive.ContentProps

export function TabsContent(props: TabsContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Content
      class={cm("flex-1 text-sm outline-none", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsIndicatorProps = TabsPrimitive.IndicatorProps

export function TabsIndicator(props: TabsIndicatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <TabsPrimitive.Indicator
      class={cm("pointer-events-none absolute z-[-1] data-[orientation=horizontal]:w-(--width) data-[orientation=vertical]:h-[var(--height)] group-data-[variant=default]/tabs-list:h-(--height) group-data-[variant=default]/tabs-list:w-[var(--width)] group-data-[variant=default]/tabs-list:rounded-md group-data-[variant=default]/tabs-list: group-data-[variant=default]/tabs-list:bg-bg group-data-[variant=default]/tabs-list:shadow-sm dark:group-data-[variant=default]/tabs-list:border dark:group-data-[variant=default]/tabs-list:bg-input group-data-[variant=line]/tabs-list:-bottom-[1px] group-data-[variant=line]/tabs-list:-left-[1px] group-data-[variant=line]/tabs-list:border-b-2 group-data-[variant=line]/tabs-list:border-fg data-[orientation=vertical]:group-data-[variant=line]/tabs-list:border-e-2", lprops.class)}
      {...rprops}
    />
  )
}

export type TabsContextProps = TabsPrimitive.ContextProps

export const TabsContext = TabsPrimitive.Context
