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
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "portalled",
  ])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <MenuPrimitive.Positioner class="<< cm_dropdown_menu_positioner_cva >>">
        <MenuPrimitive.Content
          class={cm("<< cm_dropdown_menu_content_cva >>", lprops.class)}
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
      class={cm("<< cm_dropdown_menu_label_cva >>", lprops.class)}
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
      class={cm("<< cm_dropdown_menu_item_cva >>", lprops.class)}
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
      class={cm("<< cm_dropdown_menu_checkbox_item_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="<< cm_dropdown_menu_checkbox_item_indicator_cva >>">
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
      class={cm("<< cm_dropdown_menu_radio_item_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="<< cm_dropdown_menu_radio_item_indicator_cva >>">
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
      class={cm("<< cm_dropdown_menu_separator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type DropdownMenuShortcutProps = ComponentProps<"span">

export function DropdownMenuShortcut(props: DropdownMenuShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <span
      class={cm("<< cm_dropdown_menu_shortcut_cva >>", lprops.class)}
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
      class={cm("<< cm_dropdown_menu_sub_trigger_cva >>", lprops.class)}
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
      class={cm("<< cm_dropdown_menu_sub_content_cva >>", lprops.class)}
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
      class="<< cm_dropdown_menu_sub_trigger_icon_cva >>"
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
