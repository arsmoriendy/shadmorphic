import { Accordion as AccordionPrimitive, ark } from "@ark-ui/solid"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type AccordionProps = AccordionPrimitive.RootProps

export function Accordion(props: AccordionProps) {
  const [lprops, rprops] = splitProps(props, ["class", "collapsible"])

  return (
    <AccordionPrimitive.Root
      collapsible={lprops.collapsible ?? true}
      class={cm("flex w-full flex-col", lprops.class)}
      {...rprops}
    />
  )
}

export type AccordionItemProps = AccordionPrimitive.ItemProps

export function AccordionItem(props: AccordionItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <AccordionPrimitive.Item
      class={cm("not-last:border-b", lprops.class)}
      {...rprops}
    />
  )
}

export type AccordionTriggerProps = AccordionPrimitive.ItemTriggerProps

export function AccordionTrigger(props: AccordionTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ark.h3 class="flex">
      <AccordionPrimitive.ItemTrigger
        class={cm("group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline data-[focus-visible]:border-ring data-[focus-visible]:ring-3 data-[focus-visible]:ring-ring/50 data-[focus-visible]:after:border-ring disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-fg", lprops.class)}
        {...rprops}
      >
        {lprops.children}
        <AccordionPrimitive.ItemIndicator
          class="ml-auto shrink-0 origin-center transition-transform duration-200 data-[state=open]:rotate-180"
        >
          <ChevronDownIcon />
        </AccordionPrimitive.ItemIndicator>
      </AccordionPrimitive.ItemTrigger>
    </ark.h3>
  )
}

export type AccordionContentProps = AccordionPrimitive.ItemContentProps

export function AccordionContent(props: AccordionContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <AccordionPrimitive.ItemContent
      style="--radix-accordion-content-height: var(--height)"
      class="overflow-hidden text-sm animate-accordion-down data-[state=closed]:animate-accordion-up"
      {...rprops}
    >
      <div class={cm("pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-fg [&_p:not(:last-child)]:mb-4", lprops.class)}>
        {lprops.children}
      </div>
    </AccordionPrimitive.ItemContent>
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
      data-slot="accordion-trigger-icon"
      class="pointer-events-none shrink-0"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
