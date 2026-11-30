import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type CardProps = ComponentProps<typeof ark.div> & {
  size?: "default" | "sm"
}

export function Card(props: CardProps) {
  const [lprops, rprops] = splitProps(props, ["class", "size"])

  return (
    <ark.div
      data-slot="card"
      data-size={lprops.size ?? "default"}
      class={cm("group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-fg ring-1 ring-fg/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", lprops.class)}
      {...rprops}
    />
  )
}

export type CardHeaderProps = ComponentProps<typeof ark.div>

export function CardHeader(props: CardHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="card-header"
      class={cm("group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)", lprops.class)}
      {...rprops}
    />
  )
}

export type CardTitleProps = ComponentProps<typeof ark.div>

export function CardTitle(props: CardTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="card-title"
      class={cm("font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm", lprops.class)}
      {...rprops}
    />
  )
}

export type CardDescriptionProps = ComponentProps<typeof ark.div>

export function CardDescription(props: CardDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="card-description"
      class={cm("text-sm text-muted-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type CardActionProps = ComponentProps<typeof ark.div>

export function CardAction(props: CardActionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="card-action"
      class={cm("col-start-2 row-span-2 row-start-1 self-start justify-self-end", lprops.class)}
      {...rprops}
    />
  )
}

export type CardContentProps = ComponentProps<typeof ark.div>

export function CardContent(props: CardContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="card-content"
      class={cm("px-(--card-spacing)", lprops.class)}
      {...rprops}
    />
  )
}

export type CardFooterProps = ComponentProps<typeof ark.div>

export function CardFooter(props: CardFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="card-footer"
      class={cm("flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)", lprops.class)}
      {...rprops}
    />
  )
}
