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
      class={cm("[&_svg:not([class*='size-'])]:size-4", lprops.class)}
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
              "w-auto",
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
                          "group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent",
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
      <ComboboxPrimitive.Positioner class="isolate z-50">
        <ComboboxPrimitive.Content
          data-slot="combobox-content"
          class={cm("group/combobox-content relative max-h-(--available-height) w-(--reference-width) max-w-(--available-width) min-w-[calc(var(--reference-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-fg shadow-md ring-1 ring-fg/10 duration-100 data-[chips=true]:min-w-(--reference-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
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
      class={cm("no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxItemProps = ComboboxPrimitive.ItemProps

export function ComboboxItem(props: ComboboxItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ComboboxPrimitive.Item
      class={cm("relative flex w-full cursor-default items-center gap-2 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg not-data-[variant=destructive]:data-[highlighted]:**:text-accent-fg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ComboboxPrimitive.ItemIndicator
        class="pointer-events-none absolute right-2 flex size-4 items-center justify-center"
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
      class={cm("px-2 py-1.5 text-xs text-muted-fg", lprops.class)}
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
      class={cm("hidden w-full justify-center py-2 text-center text-sm text-muted-fg group-data-empty/combobox-content:flex", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxSeparatorProps = ComponentProps<typeof Separator>

export function ComboboxSeparator(props: ComboboxSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Separator
      class={cm("-mx-1 my-1 h-px bg-border", lprops.class)}
      {...rprops}
    />
  )
}

export type ComboboxChipsProps = Omit<ComboboxPrimitive.ControlProps, "asChild">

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
              "flex min-h-8 flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent bg-clip-padding px-2.5 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40",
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
          class={cm("flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-fg has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0", lprops.class)}
        >
          {content() ??
            context().collection.stringify(lprops.value) ??
            lprops.value}
          <Show when={lprops.showRemove ?? true}>
            <Button
              data-slot="combobox-chip-remove"
              class="-ml-1 opacity-50 hover:opacity-100"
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
      class={cm("min-w-16 flex-1 outline-none", lprops.class)}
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
      class="pointer-events-none"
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
      class="pointer-events-none size-4 text-muted-fg"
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
      class="pointer-events-none"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}
