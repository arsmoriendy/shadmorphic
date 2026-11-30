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
      class={cm("flex h-8 items-center gap-0.5 rounded-lg border p-[3px]", lprops.class)}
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
      class={cm("flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-hidden select-none hover:bg-muted aria-expanded:bg-muted", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarContentProps = DropdownMenuContentProps

export function MenubarContent(props: MenubarContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <DropdownMenuContent
      class={cm("min-w-36 rounded-lg bg-popover p-1 text-popover-fg shadow-md ring-1 ring-fg/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", lprops.class)}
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
      class={cm("group/menubar-item gap-1.5 rounded-md px-1.5 py-1 text-sm data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg not-data-[variant=destructive]:data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/10 data-[variant=destructive]:data-[highlighted]:text-destructive dark:data-[variant=destructive]:data-[highlighted]:bg-destructive/20 data-[disabled]:opacity-50 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive!", lprops.class)}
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
      class={cm("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-1.5 pl-7 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0", lprops.class)}
      {...rprops}
    >
      <span class="pointer-events-none absolute left-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4">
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
      class={cm("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-1.5 pl-7 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      <span class="pointer-events-none absolute left-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4">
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
      class={cm("px-1.5 py-1 text-sm font-medium data-[inset]:pl-7", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarSeparatorProps = DropdownMenuSeparatorProps

export function MenubarSeparator(props: MenubarSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuSeparator
      class={cm("-mx-1 my-1 h-px bg-border", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarShortcutProps = DropdownMenuShortcutProps

export function MenubarShortcut(props: MenubarShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuShortcut
      class={cm("ml-auto text-xs tracking-widest text-muted-fg group-data-[highlighted]/menubar-item:text-accent-fg", lprops.class)}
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
      class={cm("gap-1.5 rounded-md px-1.5 py-1 text-sm data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[inset]:pl-7 data-[state=open]:bg-accent data-[state=open]:text-accent-fg [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    />
  )
}

export type MenubarSubContentProps = DropdownMenuSubContentProps

export function MenubarSubContent(props: MenubarSubContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuSubContent
      class={cm("min-w-32 rounded-lg bg-popover p-1 text-popover-fg shadow-lg ring-1 ring-fg/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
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
