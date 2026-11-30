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
      class={cm("flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none *:has-[>[data-slot=trace-line]]:focus-visible:ring-3 *:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/50", lprops.class)}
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
      class={cm("flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-muted-fg transition-colors in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-fg data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-60 data-[status=running]:*:data-[slot=trace-title]:shimmer", lprops.class)}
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
      class={cm("flex size-4 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ml-1", lprops.class)}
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
      class={cm("min-w-0 truncate motion-reduce:shimmer-none", lprops.class)}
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
      class={cm("shrink-0 text-muted-fg/70 tabular-nums", lprops.class)}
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
      class={cm("flex w-full min-w-0 flex-col", lprops.class)}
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
      class={cm("group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-left text-muted-fg transition-colors outline-none hover:text-fg focus-visible:ring-3 focus-visible:ring-ring/50 has-[[data-status=error]]:text-destructive", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <TraceIcon class="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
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
      class="h-(--height) min-w-0 overflow-hidden transition-[height] duration-200 data-[state=closed]:h-0"
      {...rprops}
    >
      <div
        data-slot="trace-collapsible-content-inner"
        class={cm("mt-2 mb-1 ml-[calc(--spacing(2)-1px)] min-w-0 border-l pr-1 pl-4 leading-relaxed wrap-break-word text-muted-fg", lprops.class)}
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
