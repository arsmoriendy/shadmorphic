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
      class={cm("<< cm_context_menu_trigger_cva >>", lprops.class)}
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
      <MenuPrimitive.Positioner class="<< cm_context_menu_positioner_cva >>">
        <MenuPrimitive.Content
          class={cm("<< cm_context_menu_content_cva >>", lprops.class)}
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
      class={cm("<< cm_context_menu_label_cva >>", lprops.class)}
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
      class={cm("<< cm_context_menu_item_cva >>", lprops.class)}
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
      class={cm("<< cm_context_menu_checkbox_item_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="<< cm_context_menu_checkbox_item_indicator_cva >>">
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
      class={cm("<< cm_context_menu_radio_item_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="<< cm_context_menu_radio_item_indicator_cva >>">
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
      class={cm("<< cm_context_menu_separator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ContextMenuShortcutProps = ComponentProps<"span">

export function ContextMenuShortcut(props: ContextMenuShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <span
      class={cm("<< cm_context_menu_shortcut_cva >>", lprops.class)}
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
      class={cm("<< cm_context_menu_sub_trigger_cva >>", lprops.class)}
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
      class={cm("<< cm_context_menu_sub_content_cva >>", lprops.class)}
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
      class="<< cm_context_menu_sub_trigger_icon_cva >>"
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
