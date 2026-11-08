import { Tabs as TabsPrimitive } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const tabsRootVariants = cva(
  "group/tabs flex gap-2 data-[orientation=horizontal]:flex-col"
)

export const tabsListCva = defineCvaConfig({
  variants: {
    variant: {
      default: "bg-muted",
      line: "gap-1 rounded-none bg-transparent",
    },
  },
  defaultVariants: { variant: "default" },
})

export const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-fg data-[orientation=horizontal]:h-8 data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col",
  tabsListCva
)

export const tabsTriggerVariants = cva(
  "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-fg/60 transition-all hover:text-fg has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 data-selected:text-fg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[focus-visible]:border-ring data-[focus-visible]:ring-[3px] data-[focus-visible]:ring-ring/50 data-[focus-visible]:outline-1 data-[focus-visible]:outline-ring data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start dark:text-muted-fg dark:hover:text-fg dark:data-selected:text-fg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
)

export const tabsContentVariants = cva("flex-1 text-sm outline-none")

export const tabsIndicatorVariants = cva(
  "pointer-events-none absolute z-[-1] group-data-[variant=default]/tabs-list:rounded-md group-data-[variant=default]/tabs-list:bg-bg group-data-[variant=default]/tabs-list:shadow-sm group-data-[variant=line]/tabs-list:border-b-2 group-data-[variant=line]/tabs-list:border-fg data-[orientation=vertical]:group-data-[variant=line]/tabs-list:border-e-2 data-[orientation=vertical]:group-data-[variant=line]/tabs-list:border-b-0 dark:group-data-[variant=default]/tabs-list:bg-input/30"
)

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
