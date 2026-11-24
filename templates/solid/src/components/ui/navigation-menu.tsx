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
      class={cm("<< cm_navigation_menu_cva >>", lprops.class)}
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
      class={cm("<< cm_navigation_menu_list_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type NavigationMenuItemProps = NavigationMenuPrimitive.ItemProps

export function NavigationMenuItem(props: NavigationMenuItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <NavigationMenuPrimitive.Item
      class={cm("<< cm_navigation_menu_item_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export function navigationMenuTriggerStyle() {
  return "<< cm_navigation_menu_trigger_cva >>"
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
      class={cm("<< cm_navigation_menu_content_cva >>", lprops.class)}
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
      class={cm("<< cm_navigation_menu_link_cva >>", lprops.class)}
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
      class={cm("<< cm_navigation_menu_indicator_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children ?? (
        <div class="<< cm_navigation_menu_indicator_arrow_cva >>" />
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
      class={cm("<< cm_navigation_menu_positioner_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children ?? (
        <NavigationMenuPrimitive.Viewport
          class="<< cm_navigation_menu_viewport_cva >>"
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
      class="<< cm_navigation_menu_trigger_icon_cva >>"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
