import { Menu as MenuPrimitive } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type DropdownMenuProps = MenuPrimitive.RootProps

function DropdownMenuWrapper(props: DropdownMenuProps) {
  return <MenuPrimitive.Root {...props} />
}

export type DropdownMenuTriggerProps = MenuPrimitive.TriggerProps

export const DropdownMenuTrigger = MenuPrimitive.Trigger

export type DropdownMenuContentProps = MenuPrimitive.ContentProps & {
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function DropdownMenuContent(props: DropdownMenuContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <MenuPrimitive.Positioner class="isolate z-50 outline-none">
        <MenuPrimitive.Content
          class={cm("z-50 max-h-(--available-height) w-(--reference-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-fg shadow-md ring-1 ring-fg/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:overflow-hidden data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </MenuPrimitive.Content>
      </MenuPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type DropdownMenuGroupProps = MenuPrimitive.ItemGroupProps

export const DropdownMenuGroup = MenuPrimitive.ItemGroup

export type DropdownMenuLabelProps = MenuPrimitive.ItemGroupLabelProps & {
  inset?: boolean
}

export function DropdownMenuLabel(props: DropdownMenuLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class", "inset"])

  return (
    <MenuPrimitive.ItemGroupLabel
      data-inset={lprops.inset ? "" : undefined}
      class={cm("px-1.5 py-1 text-xs font-medium text-muted-fg data-[inset]:pl-7", lprops.class)}
      {...rprops}
    />
  )
}

export type DropdownMenuItemProps = MenuPrimitive.ItemProps & {
  inset?: boolean
  variant?: "default" | "destructive"
}

export function DropdownMenuItem(props: DropdownMenuItemProps) {
  const [lprops, rprops] = splitProps(props, ["class", "inset", "variant"])

  return (
    <MenuPrimitive.Item
      data-inset={lprops.inset ? "" : undefined}
      data-variant={lprops.variant ?? "default"}
      class={cm("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg not-data-[variant=destructive]:data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/10 data-[variant=destructive]:data-[highlighted]:text-destructive dark:data-[variant=destructive]:data-[highlighted]:bg-destructive/20 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", lprops.class)}
      {...rprops}
    />
  )
}

export type DropdownMenuCheckboxItemProps = MenuPrimitive.CheckboxItemProps & {
  inset?: boolean
}

export function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.CheckboxItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      <span class="pointer-events-none absolute right-2 flex items-center justify-center">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {lprops.children}
    </MenuPrimitive.CheckboxItem>
  )
}

export type DropdownMenuRadioGroupProps = MenuPrimitive.RadioItemGroupProps

export const DropdownMenuRadioGroup = MenuPrimitive.RadioItemGroup

export type DropdownMenuRadioItemProps = MenuPrimitive.RadioItemProps & {
  inset?: boolean
}

export function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.RadioItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      <span class="pointer-events-none absolute right-2 flex items-center justify-center">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {lprops.children}
    </MenuPrimitive.RadioItem>
  )
}

export type DropdownMenuSeparatorProps = MenuPrimitive.SeparatorProps

export function DropdownMenuSeparator(props: DropdownMenuSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <MenuPrimitive.Separator
      class={cm("-mx-1 my-1 h-px bg-border", lprops.class)}
      {...rprops}
    />
  )
}

export type DropdownMenuShortcutProps = ComponentProps<"span">

export function DropdownMenuShortcut(props: DropdownMenuShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <span
      class={cm("ml-auto text-xs tracking-widest text-muted-fg group-data-[highlighted]/dropdown-menu-item:text-accent-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type DropdownMenuSubProps = MenuPrimitive.RootProps

export const DropdownMenuSub = MenuPrimitive.Root

export type DropdownMenuSubTriggerProps = MenuPrimitive.TriggerItemProps & {
  inset?: boolean
}

export function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.TriggerItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg not-data-[variant=destructive]:data-[highlighted]:**:text-accent-fg data-[inset]:pl-7 data-[state=open]:bg-accent data-[state=open]:text-accent-fg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ChevronRightIcon />
    </MenuPrimitive.TriggerItem>
  )
}

export type DropdownMenuSubContentProps = DropdownMenuContentProps

export function DropdownMenuSubContent(props: DropdownMenuSubContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DropdownMenuContent
      class={cm("w-auto min-w-[96px] rounded-lg bg-popover p-1 text-popover-fg shadow-lg ring-1 ring-fg/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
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

function ChevronRightIcon() {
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
      class="ml-auto"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

export const DropdownMenu = Object.assign(DropdownMenuWrapper, {
  ...MenuPrimitive,
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Group: DropdownMenuGroup,
  Label: DropdownMenuLabel,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioGroup: DropdownMenuRadioGroup,
  RadioItem: DropdownMenuRadioItem,
  Separator: DropdownMenuSeparator,
  Shortcut: DropdownMenuShortcut,
  Sub: DropdownMenuSub,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuSubContent,
})
