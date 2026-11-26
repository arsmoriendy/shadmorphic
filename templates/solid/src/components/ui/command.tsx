import {
  CollectionItem,
  ComboboxInputValueChangeDetails,
  Combobox as ComboboxPrimitive,
  Dialog as DialogPrimitive,
  useListCollection,
} from "@ark-ui/solid"
import { children, ComponentProps, JSX, Show, splitProps } from "solid-js"
import { Dialog } from "#/components/ui/dialog"
import { InputGroup, InputGroupAddon } from "#/components/ui/input-group"
import { Separator } from "#/components/ui/separator"
import { cm } from "#/utils/cm"

function defaultCommandFilter(itemText: string, filterText: string) {
  return itemText.toLowerCase().includes(filterText.toLowerCase())
}

export type CommandProps<T extends CollectionItem = CollectionItem> = Omit<
  ComboboxPrimitive.RootProps<T>,
  "collection"
> & {
  items: T[]
  filter?: (itemText: string, filterText: string, item: T) => boolean
}

function CommandWrapper<T extends CollectionItem = CollectionItem>(
  props: CommandProps<T>
) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "filter",
    "items",
    "onInputValueChange",
    "open",
  ])

  const { collection, filter } = useListCollection<T>({
    initialItems: lprops.items,
    filter: lprops.filter ?? defaultCommandFilter,
  })

  const handleInputValueChange = (details: ComboboxInputValueChangeDetails) => {
    filter(details.inputValue)
    lprops.onInputValueChange?.(details)
  }

  return (
    <ComboboxPrimitive.Root
      open={lprops.open ?? true}
      collection={collection()}
      onInputValueChange={handleInputValueChange}
      class={cm("<< cm_command_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CommandInputProps = ComboboxPrimitive.InputProps

export function CommandInput(props: CommandInputProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="command-input-wrapper"
      class="<< cm_command_input_wrapper_cva >>"
    >
      <InputGroup class="<< cm_command_input_group_cva >>">
        <ComboboxPrimitive.Input
          class={cm("<< cm_command_input_cva >>", lprops.class)}
          {...rprops}
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export type CommandListProps = ComboboxPrimitive.ContentProps

export function CommandList(props: CommandListProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.Content
      class={cm("<< cm_command_list_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CommandEmptyProps = ComboboxPrimitive.EmptyProps

export function CommandEmpty(props: CommandEmptyProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.Empty
      class={cm("<< cm_command_empty_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CommandGroupProps = ComboboxPrimitive.ItemGroupProps & {
  heading?: JSX.Element
}

export function CommandGroup(props: CommandGroupProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "heading"])

  const heading = children(() => lprops.heading)

  return (
    <ComboboxPrimitive.ItemGroup
      class={cm("<< cm_command_group_cva >>", lprops.class)}
      {...rprops}
    >
      <Show when={heading()} keyed>
        {(value) => (
          <ComboboxPrimitive.ItemGroupLabel data-slot="command-group-heading">
            {value}
          </ComboboxPrimitive.ItemGroupLabel>
        )}
      </Show>
      {lprops.children}
    </ComboboxPrimitive.ItemGroup>
  )
}

export type CommandItemProps = ComboboxPrimitive.ItemProps

export function CommandItem(props: CommandItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ComboboxPrimitive.Item
      class={cm("<< cm_command_item_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <CheckIcon />
    </ComboboxPrimitive.Item>
  )
}

export type CommandSeparatorProps = ComponentProps<typeof Separator>

export function CommandSeparator(props: CommandSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Separator
      class={cm("<< cm_command_separator_cva >>", lprops.class)}
      {...rprops}
      data-slot="command-separator"
    />
  )
}

export type CommandShortcutProps = ComponentProps<"span">

export function CommandShortcut(props: CommandShortcutProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <span
      data-slot="command-shortcut"
      class={cm("<< cm_command_shortcut_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CommandDialogProps = Omit<DialogPrimitive.RootProps, "children"> & {
  children: JSX.Element
  title?: JSX.Element
  description?: JSX.Element
  class?: string
  showCloseButton?: boolean
  portalled?: boolean
}

type CommandDialogBodyProps = {
  children: JSX.Element
  title?: JSX.Element
  description?: JSX.Element
}

/**
 * Resolves the JSX props inside the dialog provider. `children()` runs eagerly,
 * so resolving them in the wrapper body would create dialog parts above
 * `Dialog.Root`, where the dialog context does not exist yet.
 */
function CommandDialogBody(props: CommandDialogBodyProps) {
  const title = children(() => props.title ?? "Command Palette")
  const description = children(
    () => props.description ?? "Search for a command to run..."
  )

  return (
    <>
      <Dialog.Header class="sr-only">
        <Dialog.Title>{title()}</Dialog.Title>
        <Dialog.Description>{description()}</Dialog.Description>
      </Dialog.Header>
      {props.children}
    </>
  )
}

export function CommandDialog(props: CommandDialogProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "description",
    "portalled",
    "showCloseButton",
    "title",
  ])

  return (
    <Dialog.Root {...rprops}>
      <Dialog.Content
        portalled={lprops.portalled}
        showCloseButton={lprops.showCloseButton ?? false}
        positionerClass="items-start! pt-[33dvh]"
        data-slot="dialog-content"
        class={cm("<< cm_command_dialog_cva >>", lprops.class)}
      >
        <CommandDialogBody
          title={lprops.title}
          description={lprops.description}
        >
          {lprops.children}
        </CommandDialogBody>
      </Dialog.Content>
    </Dialog.Root>
  )
}

function SearchIcon() {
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
      class="<< cm_command_search_icon_cva >>"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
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
      class="<< cm_command_check_icon_cva >>"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export const Command = Object.assign(CommandWrapper, {
  ...ComboboxPrimitive,
  Dialog: CommandDialog,
  Input: CommandInput,
  List: CommandList,
  Empty: CommandEmpty,
  Group: CommandGroup,
  Item: CommandItem,
  Separator: CommandSeparator,
  Shortcut: CommandShortcut,
})
