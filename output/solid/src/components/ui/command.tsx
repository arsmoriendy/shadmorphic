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
      class={cm("flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-fg", lprops.class)}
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
      class="p-1 pb-0"
    >
      <InputGroup class="h-8! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <ComboboxPrimitive.Input
          class={cm("w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", lprops.class)}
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
      class={cm("no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none", lprops.class)}
      {...rprops}
    />
  )
}

export type CommandEmptyProps = ComboboxPrimitive.EmptyProps

export function CommandEmpty(props: CommandEmptyProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ComboboxPrimitive.Empty
      class={cm("py-6 text-center text-sm", lprops.class)}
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
      class={cm("overflow-hidden p-1 text-fg **:data-[slot=command-group-heading]:px-2 **:data-[slot=command-group-heading]:py-1.5 **:data-[slot=command-group-heading]:text-xs **:data-[slot=command-group-heading]:font-medium **:data-[slot=command-group-heading]:text-muted-fg", lprops.class)}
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
      class={cm("group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-muted data-[highlighted]:text-fg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[highlighted]:*:[svg]:text-fg", lprops.class)}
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
      class={cm("-mx-1 h-px bg-border", lprops.class)}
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
      class={cm("ml-auto text-xs tracking-widest text-muted-fg group-data-[highlighted]/command-item:text-fg", lprops.class)}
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
        class={cm("overflow-hidden rounded-xl! p-0", lprops.class)}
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
      class="size-4 shrink-0 opacity-50"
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
      class="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[state=checked]/command-item:opacity-100"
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
