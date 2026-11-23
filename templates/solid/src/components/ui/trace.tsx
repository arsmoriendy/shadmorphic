import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "#/components/ui/collapsible"
import type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "#/components/ui/collapsible"
import { cm } from "#/utils/cm"

export type TraceProps = ComponentProps<typeof ark.div>

export function Trace(props: TraceProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="trace"
      class={cm("<< cm_trace_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TraceLineProps = ComponentProps<typeof ark.span> & {
  status?: "running" | "error" | "pending"
}

export function TraceLine(props: TraceLineProps) {
  const [lprops, rprops] = splitProps(props, ["class", "status"])

  return (
    <ark.span
      data-slot="trace-line"
      data-status={lprops.status}
      class={cm("<< cm_trace_line_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TraceIconProps = ComponentProps<typeof ark.span>

export function TraceIcon(props: TraceIconProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="trace-icon"
      aria-hidden="true"
      class={cm("<< cm_trace_icon_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TraceTitleProps = ComponentProps<typeof ark.span>

export function TraceTitle(props: TraceTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="trace-title"
      class={cm("<< cm_trace_title_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TraceDescriptionProps = ComponentProps<typeof ark.span>

export function TraceDescription(props: TraceDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="trace-description"
      class={cm("<< cm_trace_description_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TraceCollapsibleProps = CollapsibleProps

export function TraceCollapsible(props: TraceCollapsibleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Collapsible
      data-slot="trace-collapsible"
      class={cm("<< cm_trace_collapsible_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type TraceCollapsibleTriggerProps = CollapsibleTriggerProps

export function TraceCollapsibleTrigger(props: TraceCollapsibleTriggerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      class={cm("<< cm_trace_collapsible_trigger_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <TraceIcon class="<< cm_trace_collapsible_trigger_icon_cva >>">
        <ChevronRightIcon />
      </TraceIcon>
    </CollapsibleTrigger>
  )
}

export type TraceCollapsibleContentProps = CollapsibleContentProps

export function TraceCollapsibleContent(props: TraceCollapsibleContentProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <CollapsibleContent
      data-slot="trace-collapsible-content"
      class="<< cm_trace_collapsible_content_cva >>"
      {...rprops}
    >
      <div
        data-slot="trace-collapsible-content-inner"
        class={cm("<< cm_trace_collapsible_content_inner_cva >>", lprops.class)}
      >
        {lprops.children}
      </div>
    </CollapsibleContent>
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
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
