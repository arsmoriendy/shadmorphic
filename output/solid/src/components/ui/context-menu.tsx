import { Menu as MenuPrimitive } from "@ark-ui/solid"
import { ComponentProps, ParentProps, splitProps } from "solid-js"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type ContextMenuProps = MenuPrimitive.RootProps

function ContextMenuWrapper(props: ContextMenuProps) {
  return <MenuPrimitive.Root {...props} />
}

export type ContextMenuTriggerProps = MenuPrimitive.ContextTriggerProps

export function ContextMenuTrigger(props: ContextMenuTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["class", "type"])

  return (
    <MenuPrimitive.ContextTrigger
      type={lprops.type ?? "button"}
      class={cm("select-none", lprops.class)}
      {...rprops}
    />
  )
}

export type ContextMenuPortalProps = ParentProps<{
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}>

export function ContextMenuPortal(props: ContextMenuPortalProps) {
  return (
    <MaybePortalled portalled={props.portalled}>
      {props.children}
    </MaybePortalled>
  )
}

export type ContextMenuContentProps = MenuPrimitive.ContentProps & {
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function ContextMenuContent(props: ContextMenuContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <MenuPrimitive.Positioner class="isolate z-50 outline-none">
        <MenuPrimitive.Content
          class={cm("z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-fg shadow-md ring-1 ring-fg/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </MenuPrimitive.Content>
      </MenuPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type ContextMenuGroupProps = MenuPrimitive.ItemGroupProps

export const ContextMenuGroup = MenuPrimitive.ItemGroup

export type ContextMenuLabelProps = MenuPrimitive.ItemGroupLabelProps & {
  inset?: boolean
}

export function ContextMenuLabel(props: ContextMenuLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class", "inset"])

  return (
    <MenuPrimitive.ItemGroupLabel
      data-inset={lprops.inset ? "" : undefined}
      class={cm("px-1.5 py-1 text-xs font-medium text-muted-fg data-[inset]:pl-7", lprops.class)}
      {...rprops}
    />
  )
}

export type ContextMenuItemProps = MenuPrimitive.ItemProps & {
  inset?: boolean
  variant?: "default" | "destructive"
}

export function ContextMenuItem(props: ContextMenuItemProps) {
  const [lprops, rprops] = splitProps(props, ["class", "inset", "variant"])

  return (
    <MenuPrimitive.Item
      data-inset={lprops.inset ? "" : undefined}
      data-variant={lprops.variant ?? "default"}
      class={cm("group/context-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg not-data-[variant=destructive]:data-[highlighted]:*:[svg]:text-accent-fg data-[inset]:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/10 data-[variant=destructive]:data-[highlighted]:text-destructive dark:data-[variant=destructive]:data-[highlighted]:bg-destructive/20 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", lprops.class)}
      {...rprops}
    />
  )
}

export type ContextMenuCheckboxItemProps = MenuPrimitive.CheckboxItemProps & {
  inset?: boolean
}

export function ContextMenuCheckboxItem(props: ContextMenuCheckboxItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.CheckboxItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[inset]:pl-7 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      <span class="pointer-events-none absolute right-2">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {lprops.children}
    </MenuPrimitive.CheckboxItem>
  )
}

export type ContextMenuRadioGroupProps = MenuPrimitive.RadioItemGroupProps

export const ContextMenuRadioGroup = MenuPrimitive.RadioItemGroup

export type ContextMenuRadioItemProps = MenuPrimitive.RadioItemProps & {
  inset?: boolean
}

export function ContextMenuRadioItem(props: ContextMenuRadioItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.RadioItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[inset]:pl-7 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      <span class="pointer-events-none absolute right-2">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {lprops.children}
    </MenuPrimitive.RadioItem>
  )
}

export type ContextMenuSeparatorProps = MenuPrimitive.SeparatorProps

export function ContextMenuSeparator(props: ContextMenuSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <MenuPrimitive.Separator
      class={cm("-mx-1 my-1 h-px bg-border", lprops.class)}
      {...rprops}
    />
  )
}

export type ContextMenuShortcutProps = ComponentProps<"span">

export function ContextMenuShortcut(props: ContextMenuShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <span
      class={cm("ml-auto text-xs tracking-widest text-muted-fg group-data-[highlighted]/context-menu-item:text-accent-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type ContextMenuSubProps = MenuPrimitive.RootProps

export const ContextMenuSub = MenuPrimitive.Root

export type ContextMenuSubTriggerProps = MenuPrimitive.TriggerItemProps & {
  inset?: boolean
}

export function ContextMenuSubTrigger(props: ContextMenuSubTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "inset"])

  return (
    <MenuPrimitive.TriggerItem
      data-inset={lprops.inset ? "" : undefined}
      class={cm("flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg data-[inset]:pl-7 data-[state=open]:bg-accent data-[state=open]:text-accent-fg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ChevronRightIcon />
    </MenuPrimitive.TriggerItem>
  )
}

export type ContextMenuSubContentProps = ContextMenuContentProps

export function ContextMenuSubContent(props: ContextMenuSubContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ContextMenuContent
      class={cm("shadow-lg", lprops.class)}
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

export const ContextMenu = Object.assign(ContextMenuWrapper, {
  ...MenuPrimitive,
  Trigger: ContextMenuTrigger,
  ContextTrigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Group: ContextMenuGroup,
  Label: ContextMenuLabel,
  Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Separator: ContextMenuSeparator,
  Shortcut: ContextMenuShortcut,
  Portal: ContextMenuPortal,
  Sub: ContextMenuSub,
  SubTrigger: ContextMenuSubTrigger,
  SubContent: ContextMenuSubContent,
})
