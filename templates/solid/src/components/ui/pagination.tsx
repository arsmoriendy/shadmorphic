import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { ButtonProps, buttonVariants } from "#/components/ui/button"
import { cm } from "#/utils/cm"

export type PaginationProps = ComponentProps<typeof ark.nav>

export function Pagination(props: PaginationProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      class={cm("<< cm_pagination_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type PaginationContentProps = ComponentProps<typeof ark.ul>

export function PaginationContent(props: PaginationContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.ul
      data-slot="pagination-content"
      class={cm("<< cm_pagination_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type PaginationItemProps = ComponentProps<typeof ark.li>

export function PaginationItem(props: PaginationItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.li data-slot="pagination-item" class={lprops.class} {...rprops} />
  )
}

export type PaginationLinkProps = {
  isActive?: boolean
} & Pick<ButtonProps, "size"> &
  ComponentProps<typeof ark.a>

export function PaginationLink(props: PaginationLinkProps) {
  const [lprops, rprops] = splitProps(props, ["class", "isActive", "size"])

  return (
    <ark.a
      aria-current={lprops.isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={lprops.isActive}
      class={cm(
        buttonVariants({
          scheme: lprops.isActive ? "outline" : "ghost",
          size: lprops.size ?? "icon",
        }),
        lprops.class
      )}
      {...rprops}
    />
  )
}

export type PaginationPreviousProps = PaginationLinkProps & { text?: string }

export function PaginationPrevious(props: PaginationPreviousProps) {
  const [lprops, rprops] = splitProps(props, ["class", "text"])

  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="md"
      class={cm("<< cm_pagination_previous_cva >>", lprops.class)}
      {...rprops}
    >
      <ChevronLeftIcon data-icon="inline-start" />
      <span class="hidden sm:block">{lprops.text ?? "Previous"}</span>
    </PaginationLink>
  )
}

export type PaginationNextProps = PaginationLinkProps & { text?: string }

export function PaginationNext(props: PaginationNextProps) {
  const [lprops, rprops] = splitProps(props, ["class", "text"])

  return (
    <PaginationLink
      aria-label="Go to next page"
      size="md"
      class={cm("<< cm_pagination_next_cva >>", lprops.class)}
      {...rprops}
    >
      <span class="hidden sm:block">{lprops.text ?? "Next"}</span>
      <ChevronRightIcon data-icon="inline-end" />
    </PaginationLink>
  )
}

export type PaginationEllipsisProps = ComponentProps<typeof ark.span>

export function PaginationEllipsis(props: PaginationEllipsisProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      class={cm("<< cm_pagination_ellipsis_cva >>", lprops.class)}
      {...rprops}
    >
      <MoreHorizontalIcon />
      <span class="sr-only">More pages</span>
    </ark.span>
  )
}

function ChevronLeftIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function MoreHorizontalIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  )
}
