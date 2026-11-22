import { ark, Select as SelectPrimitive } from "@ark-ui/solid"
import type { CollectionItem } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type SelectProps<T extends CollectionItem> = SelectPrimitive.RootProps<T>

function SelectWrapper<T extends CollectionItem>(props: SelectProps<T>) {
  return <SelectPrimitive.Root {...props} />
}

export type SelectGroupProps = SelectPrimitive.ItemGroupProps

export function SelectGroup(props: SelectGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <SelectPrimitive.ItemGroup
      class={cm("<< cm_select_group_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SelectValueProps = SelectPrimitive.ValueTextProps

export function SelectValue(props: SelectValueProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <SelectPrimitive.ValueText
      data-slot="select-value"
      class={cm("<< cm_select_value_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SelectTriggerProps = SelectPrimitive.TriggerProps & {
  size?: "sm" | "default"
}

export function SelectTrigger(props: SelectTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "size"])

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={lprops.size ?? "default"}
      class={cm("<< cm_select_trigger_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <SelectPrimitive.Indicator>
        <ChevronDownIcon class="<< cm_select_trigger_icon_cva >>" />
      </SelectPrimitive.Indicator>
    </SelectPrimitive.Trigger>
  )
}

export type SelectContentProps = SelectPrimitive.ContentProps & {
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function SelectContent(props: SelectContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <SelectPrimitive.Positioner class="<< cm_select_positioner_cva >>">
        <SelectPrimitive.Content
          class={cm("<< cm_select_content_cva >>", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </SelectPrimitive.Content>
      </SelectPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type SelectLabelProps = SelectPrimitive.ItemGroupLabelProps

export function SelectLabel(props: SelectLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <SelectPrimitive.ItemGroupLabel
      class={cm("<< cm_select_label_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SelectItemProps = SelectPrimitive.ItemProps

export function SelectItem(props: SelectItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <SelectPrimitive.Item
      class={cm("<< cm_select_item_cva >>", lprops.class)}
      {...rprops}
    >
      <SelectPrimitive.ItemText class="<< cm_select_item_text_cva >>">
        {lprops.children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator class="<< cm_select_item_indicator_cva >>">
        <CheckIcon />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

export type SelectSeparatorProps = ComponentProps<typeof ark.div>

export function SelectSeparator(props: SelectSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      role="separator"
      data-slot="select-separator"
      class={cm("<< cm_select_separator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type SelectScrollUpButtonProps = ComponentProps<typeof ark.div>

export function SelectScrollUpButton(props: SelectScrollUpButtonProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      aria-hidden="true"
      data-slot="select-scroll-up-button"
      class={cm("<< cm_select_scroll_up_button_cva >>", lprops.class)}
      {...rprops}
    >
      <ChevronUpIcon />
    </ark.div>
  )
}

export type SelectScrollDownButtonProps = ComponentProps<typeof ark.div>

export function SelectScrollDownButton(props: SelectScrollDownButtonProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      aria-hidden="true"
      data-slot="select-scroll-down-button"
      class={cm("<< cm_select_scroll_down_button_cva >>", lprops.class)}
      {...rprops}
    >
      <ChevronDownIcon />
    </ark.div>
  )
}

function ChevronDownIcon(props: { class?: string }) {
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
      class={props.class}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function ChevronUpIcon() {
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
      <path d="m18 15-6-6-6 6" />
    </svg>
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

export const Select = Object.assign(SelectWrapper, {
  ...SelectPrimitive,
  Group: SelectGroup,
  Value: SelectValue,
  Trigger: SelectTrigger,
  Content: SelectContent,
  Label: SelectLabel,
  Item: SelectItem,
  Separator: SelectSeparator,
  ScrollUpButton: SelectScrollUpButton,
  ScrollDownButton: SelectScrollDownButton,
})
