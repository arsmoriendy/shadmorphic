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
      class={cm("<< cm_card_cva >>", lprops.class)}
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
      class={cm("<< cm_card_header_cva >>", lprops.class)}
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
      class={cm("<< cm_card_title_cva >>", lprops.class)}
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
      class={cm("<< cm_card_description_cva >>", lprops.class)}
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
      class={cm("<< cm_card_action_cva >>", lprops.class)}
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
      class={cm("<< cm_card_content_cva >>", lprops.class)}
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
      class={cm("<< cm_card_footer_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
