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
      class={cm("scroll-my-1 p-1", lprops.class)}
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
      class={cm("flex flex-1 text-left", lprops.class)}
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
      class={cm("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none data-[focus-visible]:border-ring data-[focus-visible]:ring-3 data-[focus-visible]:ring-ring/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/20 data-[placeholder-shown]:text-muted-fg data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:data-[invalid]:border-destructive/50 dark:data-[invalid]:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <SelectPrimitive.Indicator>
        <ChevronDownIcon class="pointer-events-none size-4 text-muted-fg" />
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
      <SelectPrimitive.Positioner class="isolate z-50">
        <SelectPrimitive.Content
          class={cm("relative isolate z-50 max-h-(--available-height) w-(--reference-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-fg shadow-md ring-1 ring-fg/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", lprops.class)}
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
      class={cm("px-1.5 py-1 text-xs text-muted-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type SelectItemProps = SelectPrimitive.ItemProps

export function SelectItem(props: SelectItemProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <SelectPrimitive.Item
      class={cm("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-fg not-data-[variant=destructive]:data-[highlighted]:**:text-accent-fg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", lprops.class)}
      {...rprops}
    >
      <SelectPrimitive.ItemText class="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {lprops.children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator class="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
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
      class={cm("pointer-events-none -mx-1 my-1 h-px bg-border", lprops.class)}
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
      class={cm("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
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
      class={cm("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", lprops.class)}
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
