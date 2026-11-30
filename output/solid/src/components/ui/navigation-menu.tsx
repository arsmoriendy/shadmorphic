import { NavigationMenu as NavigationMenuPrimitive } from "@ark-ui/solid/navigation-menu"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type NavigationMenuProps = NavigationMenuPrimitive.RootProps & {
  /** Aligns the shared viewport panel to the active trigger. Defaults to `"start"`. */
  align?: NavigationMenuPrimitive.ViewportPositionerProps["align"]
}

export function NavigationMenu(props: NavigationMenuProps) {
  const [lprops, rprops] = splitProps(props, ["align", "children", "class"])

  return (
    <NavigationMenuPrimitive.Root
      class={cm("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <NavigationMenuPositioner align={lprops.align ?? "start"} />
    </NavigationMenuPrimitive.Root>
  )
}

export type NavigationMenuListProps = NavigationMenuPrimitive.ListProps

export function NavigationMenuList(props: NavigationMenuListProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <NavigationMenuPrimitive.List
      class={cm("group flex flex-1 list-none items-center justify-center gap-0", lprops.class)}
      {...rprops}
    />
  )
}

export type NavigationMenuItemProps = NavigationMenuPrimitive.ItemProps

export function NavigationMenuItem(props: NavigationMenuItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <NavigationMenuPrimitive.Item
      class={cm("relative", lprops.class)}
      {...rprops}
    />
  )
}

export function navigationMenuTriggerStyle() {
  return "group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[state=open]:bg-muted/50 data-[state=open]:hover:bg-muted data-[state=open]:focus:bg-muted"
}

export type NavigationMenuTriggerProps = NavigationMenuPrimitive.TriggerProps

export function NavigationMenuTrigger(props: NavigationMenuTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <NavigationMenuPrimitive.Trigger
      class={cm(navigationMenuTriggerStyle(), "group", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ChevronDownIcon />
    </NavigationMenuPrimitive.Trigger>
  )
}

export type NavigationMenuContentProps = NavigationMenuPrimitive.ContentProps

export function NavigationMenuContent(props: NavigationMenuContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      class={cm("absolute top-0 left-0 h-auto w-auto p-1 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none", lprops.class)}
      {...rprops}
    >
      {lprops.children}
    </NavigationMenuPrimitive.Content>
  )
}

export type NavigationMenuLinkProps = NavigationMenuPrimitive.LinkProps

export function NavigationMenuLink(props: NavigationMenuLinkProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      class={cm("flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-[current]:bg-muted/50 data-[current]:hover:bg-muted data-[current]:focus:bg-muted [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    />
  )
}

export type NavigationMenuIndicatorProps =
  NavigationMenuPrimitive.IndicatorProps

export function NavigationMenuIndicator(props: NavigationMenuIndicatorProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <NavigationMenuPrimitive.Indicator
      class={cm("absolute top-full z-[1] flex h-1.5 w-(--trigger-width) items-end justify-center overflow-hidden left-(--trigger-x) transition-[left,width] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=open]:animate-in data-[state=open]:fade-in data-[state=closed]:animate-out data-[state=closed]:fade-out", lprops.class)}
      {...rprops}
    >
      {lprops.children ?? (
        <div class="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
      )}
    </NavigationMenuPrimitive.Indicator>
  )
}

export type NavigationMenuPositionerProps =
  NavigationMenuPrimitive.ViewportPositionerProps

export function NavigationMenuPositioner(props: NavigationMenuPositionerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <NavigationMenuPrimitive.ViewportPositioner
      class={cm("pointer-events-none absolute top-full z-50 mt-2 left-(--viewport-x) transition-[left] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]", lprops.class)}
      {...rprops}
    >
      {lprops.children ?? (
        <NavigationMenuPrimitive.Viewport
          class="pointer-events-auto relative overflow-hidden rounded-lg bg-popover text-popover-fg shadow ring-1 ring-fg/10 w-(--viewport-width) h-(--viewport-height) transition-[width,height] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
        />
      )}
    </NavigationMenuPrimitive.ViewportPositioner>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="relative top-px ml-1 size-3 transition duration-300 group-data-[state=open]/navigation-menu-trigger:rotate-180"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
