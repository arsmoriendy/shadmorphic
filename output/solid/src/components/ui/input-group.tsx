import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { Button } from "#/components/ui/button"
import { Input } from "#/components/ui/input"
import { Textarea } from "#/components/ui/textarea"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

const inputGroupAddonCva = defineCvaConfig({
  variants: {
    align: {
      "inline-start": "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
      "inline-end": "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
      "block-start": "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
      "block-end": "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
    },
  },
  defaultVariants: { align: "inline-start" },
})

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-fg select-none group-data-[disabled]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  inputGroupAddonCva
)

const inputGroupButtonCva = defineCvaConfig({
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "",
      "icon-xs": "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
      "icon-sm": "size-8 p-0 has-[>svg]:p-0",
    },
  },
  defaultVariants: { size: "xs" },
})

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none",
  inputGroupButtonCva
)

export type InputGroupProps = ComponentProps<typeof ark.div>

export function InputGroup(props: InputGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="input-group"
      role="group"
      class={cm("group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:bg-input/50 has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][data-invalid]]:border-destructive has-[[data-slot][data-invalid]]:ring-3 has-[[data-slot][data-invalid]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 dark:has-disabled:bg-input/80 dark:has-[[data-slot][data-invalid]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5", lprops.class)}
      {...rprops}
    />
  )
}

/** Clicking an addon focuses the control it wraps, unless a button was hit. */
function focusAddonInput(
  event: MouseEvent & { currentTarget: HTMLDivElement }
) {
  const target = event.target as HTMLElement | null

  if (target?.closest("button")) return

  event.currentTarget.parentElement?.querySelector("input")?.focus()
}

export type InputGroupAddonProps = ComponentProps<typeof ark.div> &
  VariantProps<typeof inputGroupAddonVariants>

export function InputGroupAddon(props: InputGroupAddonProps) {
  const [lprops, rprops] = splitProps(props, ["class", "align"])

  const align = () => lprops.align ?? "inline-start"

  return (
    <ark.div
      role="group"
      data-slot="input-group-addon"
      data-align={align()}
      class={cm(inputGroupAddonVariants({ align: align() }), lprops.class)}
      onClick={focusAddonInput}
      {...rprops}
    />
  )
}

export type InputGroupButtonProps = Omit<
  ComponentProps<typeof Button>,
  "size" | "type"
> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset"
  }

export function InputGroupButton(props: InputGroupButtonProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "scheme",
    "size",
    "type",
  ])

  const scheme = () => lprops.scheme ?? "ghost"
  const size = () => lprops.size ?? "xs"

  return (
    <Button
      type={lprops.type ?? "button"}
      data-slot="input-group-button"
      data-size={size()}
      scheme={scheme()}
      class={cm(inputGroupButtonVariants({ size: size() }), lprops.class)}
      {...rprops}
    />
  )
}

export type InputGroupTextProps = ComponentProps<typeof ark.span>

export function InputGroupText(props: InputGroupTextProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="input-group-text"
      class={cm("flex items-center gap-2 text-sm text-muted-fg [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    />
  )
}

export type InputGroupInputProps = ComponentProps<typeof Input>

export function InputGroupInput(props: InputGroupInputProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Input
      data-slot="input-group-control"
      class={cm("flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent data-[invalid]:ring-0 dark:bg-transparent dark:disabled:bg-transparent", lprops.class)}
      {...rprops}
    />
  )
}

export type InputGroupTextareaProps = ComponentProps<typeof Textarea>

export function InputGroupTextarea(props: InputGroupTextareaProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Textarea
      data-slot="input-group-control"
      class={cm("flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent data-[invalid]:ring-0 dark:bg-transparent dark:disabled:bg-transparent", lprops.class)}
      {...rprops}
    />
  )
}
