import { Accordion as AccordionPrimitive, ark } from "@ark-ui/solid"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type AccordionProps = AccordionPrimitive.RootProps

export function Accordion(props: AccordionProps) {
  const [lprops, rprops] = splitProps(props, ["class", "collapsible"])

  return (
    <AccordionPrimitive.Root
      collapsible={lprops.collapsible ?? true}
      class={cm("<< cm_accordion_root_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AccordionItemProps = AccordionPrimitive.ItemProps

export function AccordionItem(props: AccordionItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <AccordionPrimitive.Item
      class={cm("<< cm_accordion_item_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type AccordionTriggerProps = AccordionPrimitive.ItemTriggerProps

export function AccordionTrigger(props: AccordionTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ark.h3 class="<< cm_accordion_header_cva >>">
      <AccordionPrimitive.ItemTrigger
        class={cm("<< cm_accordion_trigger_cva >>", lprops.class)}
        {...rprops}
      >
        {lprops.children}
        <AccordionPrimitive.ItemIndicator
          class="<< cm_accordion_indicator_cva >>"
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
      class="<< cm_accordion_content_cva >>"
      {...rprops}
    >
      <div class={cm("<< cm_accordion_content_inner_cva >>", lprops.class)}>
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
      class="<< cm_accordion_trigger_icon_cva >>"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
