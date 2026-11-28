import { CollectionItem, Combobox as ComboboxPrimitive } from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { Button } from "#/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "#/components/ui/input-group"
import { Separator } from "#/components/ui/separator"
import { MaybePortalled } from "#/lib/maybe-portalled"
import { cm } from "#/utils/cm"

export type ComboboxClearProps = Omit<
  ComboboxPrimitive.ClearTriggerProps,
  "children"
>

export function ComboboxClear(props: ComboboxClearProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.ClearTrigger
      asChild={(clearProps) => {
        const clear = clearProps()

        return (
          <InputGroupButton
            {...clear}
            data-slot="combobox-clear"
            size="icon-xs"
            scheme="ghost"
            class={cm(clear.class, lprops.class)}
          >
            <XIcon />
          </InputGroupButton>
        )
      }}
      {...rprops}
    />
  )
}

export type ComboboxTriggerProps = ComboboxPrimitive.TriggerProps

export function ComboboxTrigger(props: ComboboxTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ComboboxPrimitive.Trigger
      class={cm("<< cm_combobox_trigger_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ChevronDownIcon />
    </ComboboxPrimitive.Trigger>
  )
}

export type ComboboxInputProps = ComboboxPrimitive.InputProps & {
  showTrigger?: boolean
  showClear?: boolean
  invalid?: boolean
}

export function ComboboxInput(props: ComboboxInputProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "disabled",
    "invalid",
    "showClear",
    "showTrigger",
  ])

  const content = children(() => lprops.children)

  return (
    <ComboboxPrimitive.Control
      asChild={(controlProps) => {
        const control = controlProps()

        return (
          <InputGroup
            {...control}
            class={cm(
              "<< cm_combobox_input_group_cva >>",
              control.class,
              lprops.class
            )}
          >
            <ComboboxPrimitive.Input
              asChild={(inputProps) => {
                const input =
                  inputProps() as JSX.InputHTMLAttributes<HTMLInputElement>

                return (
                  <InputGroupInput
                    {...input}
                    disabled={lprops.disabled ?? input.disabled}
                    invalid={lprops.invalid}
                  />
                )
              }}
              {...rprops}
            />
            <InputGroupAddon align="inline-end">
              <Show when={lprops.showTrigger ?? true}>
                <ComboboxPrimitive.Trigger
                  asChild={(triggerProps) => {
                    const trigger = triggerProps()
                    const triggerDisabled = (trigger as { disabled?: boolean })
                      .disabled

                    return (
                      <InputGroupButton
                        {...trigger}
                        size="icon-xs"
                        scheme="ghost"
                        disabled={lprops.disabled ?? triggerDisabled}
                        class={cm(
                          "<< cm_combobox_trigger_button_cva >>",
                          trigger.class
                        )}
                      >
                        <ChevronDownIcon />
                      </InputGroupButton>
                    )
                  }}
                />
              </Show>
              <Show when={lprops.showClear ?? false}>
                <ComboboxClear disabled={lprops.disabled} />
              </Show>
            </InputGroupAddon>
            {content()}
          </InputGroup>
        )
      }}
    />
  )
}

export type ComboboxContentProps = ComboboxPrimitive.ContentProps & {
  /** Renders inside a portal. Defaults to `true`. */
  portalled?: boolean
}

export function ComboboxContent(props: ComboboxContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "portalled"])

  return (
    <MaybePortalled portalled={lprops.portalled}>
      <ComboboxPrimitive.Positioner class="<< cm_combobox_positioner_cva >>">
        <ComboboxPrimitive.Content
          data-slot="combobox-content"
          class={cm("<< cm_combobox_content_cva >>", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </ComboboxPrimitive.Content>
      </ComboboxPrimitive.Positioner>
    </MaybePortalled>
  )
}

export type ComboboxListProps = ComboboxPrimitive.ListProps

export function ComboboxList(props: ComboboxListProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.List
      class={cm("<< cm_combobox_list_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxItemProps = ComboboxPrimitive.ItemProps

export function ComboboxItem(props: ComboboxItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ComboboxPrimitive.Item
      class={cm("<< cm_combobox_item_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ComboboxPrimitive.ItemIndicator
        class="<< cm_combobox_item_indicator_cva >>"
      >
        <CheckIcon />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

export type ComboboxGroupProps = ComboboxPrimitive.ItemGroupProps

export const ComboboxGroup = ComboboxPrimitive.ItemGroup

export type ComboboxLabelProps = ComboboxPrimitive.ItemGroupLabelProps

export function ComboboxLabel(props: ComboboxLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.ItemGroupLabel
      class={cm("<< cm_combobox_label_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxCollectionProps = {
  children?: JSX.Element
}

export function ComboboxCollection(props: ComboboxCollectionProps) {
  return <>{props.children}</>
}

export type ComboboxEmptyProps = ComboboxPrimitive.EmptyProps

export function ComboboxEmpty(props: ComboboxEmptyProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.Empty
      class={cm("<< cm_combobox_empty_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxSeparatorProps = ComponentProps<typeof Separator>

export function ComboboxSeparator(props: ComboboxSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Separator
      class={cm("<< cm_combobox_separator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxChipsProps = Omit<
  ComboboxPrimitive.ControlProps,
  "asChild"
>

export function ComboboxChips(props: ComboboxChipsProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  const content = children(() => lprops.children)

  return (
    <ComboboxPrimitive.Control
      asChild={(controlProps) => {
        const control = controlProps()

        return (
          <div
            {...control}
            data-slot="combobox-chips"
            class={cm(
              "<< cm_combobox_chips_cva >>",
              control.class,
              lprops.class
            )}
          >
            {content()}
          </div>
        )
      }}
      {...rprops}
    />
  )
}

export type ComboboxChipProps = {
  value: string
  showRemove?: boolean
  children?: JSX.Element
  class?: string
}

export function ComboboxChip(props: ComboboxChipProps) {
  const [lprops] = splitProps(props, [
    "children",
    "class",
    "showRemove",
    "value",
  ])

  const content = children(() => lprops.children)

  return (
    <ComboboxPrimitive.Context>
      {(context) => (
        <div
          data-slot="combobox-chip"
          class={cm("<< cm_combobox_chip_cva >>", lprops.class)}
        >
          {content() ??
            context().collection.stringify(lprops.value) ??
            lprops.value}
          <Show when={lprops.showRemove ?? true}>
            <Button
              data-slot="combobox-chip-remove"
              class="<< cm_combobox_chip_remove_cva >>"
              scheme="ghost"
              size="icon-xs"
              type="button"
              onClick={() => {
                const combobox = context()

                combobox.setValue(
                  combobox.value.filter((value) => value !== lprops.value)
                )
              }}
            >
              <XIcon />
            </Button>
          </Show>
        </div>
      )}
    </ComboboxPrimitive.Context>
  )
}

export type ComboboxChipsInputProps = ComboboxPrimitive.InputProps

export function ComboboxChipsInput(props: ComboboxChipsInputProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      class={cm("<< cm_combobox_chip_input_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxValueProps = {
  children?: JSX.Element
  class?: string
}

export function ComboboxValue(props: ComboboxValueProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  const value = children(() => lprops.children)

  return (
    <ComboboxPrimitive.Context>
      {(context) => (
        <span class={lprops.class} {...rprops}>
          {value() ?? context().value.join(", ")}
        </span>
      )}
    </ComboboxPrimitive.Context>
  )
}

export type ComboboxProps<T extends CollectionItem> =
  ComboboxPrimitive.RootProps<T>

function ComboboxWrapper<T extends CollectionItem>(props: ComboboxProps<T>) {
  return <ComboboxPrimitive.Root {...props} />
}

export const Combobox = Object.assign(ComboboxWrapper, {
  ...ComboboxPrimitive,
  Chip: ComboboxChip,
  Chips: ComboboxChips,
  ChipsInput: ComboboxChipsInput,
  Clear: ComboboxClear,
  Collection: ComboboxCollection,
  Content: ComboboxContent,
  Empty: ComboboxEmpty,
  Group: ComboboxGroup,
  Input: ComboboxInput,
  Item: ComboboxItem,
  Label: ComboboxLabel,
  List: ComboboxList,
  Separator: ComboboxSeparator,
  Trigger: ComboboxTrigger,
  Value: ComboboxValue,
})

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
      class="<< cm_combobox_item_indicator_icon_cva >>"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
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
      class="<< cm_combobox_trigger_icon_cva >>"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function XIcon() {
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
      class="<< cm_combobox_clear_icon_cva >>"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}
