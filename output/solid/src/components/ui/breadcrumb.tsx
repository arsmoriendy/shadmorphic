import { ark } from "@ark-ui/solid"
import { children, ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type BreadcrumbProps = ComponentProps<typeof ark.nav>

export function Breadcrumb(props: BreadcrumbProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      class={lprops.class}
      {...rprops}
    />
  )
}

export type BreadcrumbListProps = ComponentProps<typeof ark.ol>

export function BreadcrumbList(props: BreadcrumbListProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.ol
      data-slot="breadcrumb-list"
      class={cm("flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type BreadcrumbItemProps = ComponentProps<typeof ark.li>

export function BreadcrumbItem(props: BreadcrumbItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.li
      data-slot="breadcrumb-item"
      class={cm("inline-flex items-center gap-1", lprops.class)}
      {...rprops}
    />
  )
}

export type BreadcrumbLinkProps = ComponentProps<typeof ark.a>

export function BreadcrumbLink(props: BreadcrumbLinkProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.a
      data-slot="breadcrumb-link"
      class={cm("transition-colors hover:text-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type BreadcrumbPageProps = ComponentProps<typeof ark.span>

export function BreadcrumbPage(props: BreadcrumbPageProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      class={cm("font-normal text-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type BreadcrumbSeparatorProps = ComponentProps<typeof ark.li>

export function BreadcrumbSeparator(props: BreadcrumbSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children"])
  const resolvedChildren = children(() => lprops.children)

  return (
    <ark.li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      class={cm("[&>svg]:size-3.5", lprops.class)}
      {...rprops}
    >
      {resolvedChildren() ?? <ChevronRightIcon />}
    </ark.li>
  )
}

export type BreadcrumbEllipsisProps = ComponentProps<typeof ark.span>

export function BreadcrumbEllipsis(props: BreadcrumbEllipsisProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      class={cm("flex size-5 items-center justify-center [&>svg]:size-4", lprops.class)}
      {...rprops}
    >
      <MoreHorizontalIcon />
      <span class="sr-only">More</span>
    </ark.span>
  )
}

function ChevronRightIcon() {
  return (
    <svg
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

function MoreHorizontalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  )
}
