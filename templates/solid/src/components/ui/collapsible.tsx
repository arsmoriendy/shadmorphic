import { Collapsible as CollapsiblePrimitive } from "@ark-ui/solid"

export type CollapsibleProps = CollapsiblePrimitive.RootProps

export function Collapsible(props: CollapsibleProps) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

export type CollapsibleTriggerProps = CollapsiblePrimitive.TriggerProps

export function CollapsibleTrigger(props: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  )
}

export type CollapsibleContentProps = CollapsiblePrimitive.ContentProps

export function CollapsibleContent(props: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Content data-slot="collapsible-content" {...props} />
  )
}
