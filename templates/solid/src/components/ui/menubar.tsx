import { Menu as MenuPrimitive } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"
import type {
  DropdownMenuContentProps,
  DropdownMenuGroupProps,
  DropdownMenuItemProps,
  DropdownMenuLabelProps,
  DropdownMenuProps,
  DropdownMenuRadioGroupProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
  DropdownMenuSubContentProps,
  DropdownMenuSubProps,
  DropdownMenuSubTriggerProps,
  DropdownMenuTriggerProps,
} from "#/components/ui/dropdown-menu"
import { MaybePortalled } from "#/lib/maybe-portalled"
import type { MaybePortalledProps } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type MenubarProps = ComponentProps<"div">

function MenubarWrapper(props: MenubarProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      role="menubar"
      aria-orientation="horizontal"
      class={cm("<< cm_menubar_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarMenuProps = DropdownMenuProps

export function MenubarMenu(props: MenubarMenuProps) {
  return <DropdownMenu {...props} />
}

export type MenubarGroupProps = DropdownMenuGroupProps

export function MenubarGroup(props: MenubarGroupProps) {
  return <DropdownMenuGroup {...props} />
}

export type MenubarPortalProps = MaybePortalledProps

export function MenubarPortal(props: MenubarPortalProps) {
  return <MaybePortalled {...props} />
}

export type MenubarTriggerProps = DropdownMenuTriggerProps

export function MenubarTrigger(props: MenubarTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuTrigger
      class={cm("<< cm_menubar_trigger_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarContentProps = DropdownMenuContentProps

export function MenubarContent(props: MenubarContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <DropdownMenuContent
      class={cm("<< cm_menubar_content_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
    </DropdownMenuContent>
  )
}

export type MenubarItemProps = DropdownMenuItemProps

export function MenubarItem(props: MenubarItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuItem
      class={cm("<< cm_menubar_item_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarCheckboxItemProps = MenuPrimitive.CheckboxItemProps & {
  inset?: boolean
}

export function MenubarCheckboxItem(props: MenubarCheckboxItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.CheckboxItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("<< cm_menubar_checkbox_item_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="<< cm_menubar_checkbox_item_indicator_cva >>">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {lprops.children}
    </MenuPrimitive.CheckboxItem>
  )
}

export type MenubarRadioGroupProps = DropdownMenuRadioGroupProps

export function MenubarRadioGroup(props: MenubarRadioGroupProps) {
  return <DropdownMenuRadioGroup {...props} />
}

export type MenubarRadioItemProps = MenuPrimitive.RadioItemProps & {
  inset?: boolean
}

export function MenubarRadioItem(props: MenubarRadioItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.RadioItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("<< cm_menubar_radio_item_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="<< cm_menubar_radio_item_indicator_cva >>">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {lprops.children}
    </MenuPrimitive.RadioItem>
  )
}

export type MenubarLabelProps = DropdownMenuLabelProps

export function MenubarLabel(props: MenubarLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuLabel
      class={cm("<< cm_menubar_label_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarSeparatorProps = DropdownMenuSeparatorProps

export function MenubarSeparator(props: MenubarSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuSeparator
      class={cm("<< cm_menubar_separator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarShortcutProps = DropdownMenuShortcutProps

export function MenubarShortcut(props: MenubarShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuShortcut
      class={cm("<< cm_menubar_shortcut_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarSubProps = DropdownMenuSubProps

export function MenubarSub(props: MenubarSubProps) {
  return <DropdownMenuSub {...props} />
}

export type MenubarSubTriggerProps = DropdownMenuSubTriggerProps

export function MenubarSubTrigger(props: MenubarSubTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuSubTrigger
      class={cm("<< cm_menubar_sub_trigger_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarSubContentProps = DropdownMenuSubContentProps

export function MenubarSubContent(props: MenubarSubContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuSubContent
      class={cm("<< cm_menubar_sub_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

function CheckIcon() {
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
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export const Menubar = Object.assign(MenubarWrapper, {
  ...MenuPrimitive,
  Menu: MenubarMenu,
  Portal: MenubarPortal,
  Trigger: MenubarTrigger,
  Content: MenubarContent,
  Group: MenubarGroup,
  Item: MenubarItem,
  CheckboxItem: MenubarCheckboxItem,
  RadioGroup: MenubarRadioGroup,
  RadioItem: MenubarRadioItem,
  Label: MenubarLabel,
  Separator: MenubarSeparator,
  Shortcut: MenubarShortcut,
  Sub: MenubarSub,
  SubTrigger: MenubarSubTrigger,
  SubContent: MenubarSubContent,
})
