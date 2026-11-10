import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const tableContainerVariants = cva("relative w-full overflow-x-auto")

export const tableVariants = cva("w-full caption-bottom text-sm")

export const tableHeaderVariants = cva("")

export const tableBodyVariants = cva("[&_tr:last-child]:border-0")

export const tableFooterVariants = cva(
  "border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0"
)

export const tableRowVariants = cva(
  "border-b border-border transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted"
)

export const tableHeadVariants = cva(
  "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-fg"
)

export const tableCellVariants = cva("p-2 align-middle whitespace-nowrap")

export const tableCaptionVariants = cva("mt-4 text-sm text-muted-fg")

export type TableProps = ComponentProps<typeof ark.table>

export function Table(props: TableProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div data-slot="table-container" class={tableContainerVariants()}>
      <ark.table
        data-slot="table"
        class={cm(tableVariants(), lprops.class)}
        {...rprops}
      />
    </div>
  )
}

export type TableHeaderProps = ComponentProps<typeof ark.thead>

export function TableHeader(props: TableHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.thead
      data-slot="table-header"
      class={cm(tableHeaderVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TableBodyProps = ComponentProps<typeof ark.tbody>

export function TableBody(props: TableBodyProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.tbody
      data-slot="table-body"
      class={cm(tableBodyVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TableFooterProps = ComponentProps<typeof ark.tfoot>

export function TableFooter(props: TableFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.tfoot
      data-slot="table-footer"
      class={cm(tableFooterVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TableRowProps = ComponentProps<typeof ark.tr>

export function TableRow(props: TableRowProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.tr
      data-slot="table-row"
      class={cm(tableRowVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TableHeadProps = ComponentProps<typeof ark.th>

export function TableHead(props: TableHeadProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.th
      data-slot="table-head"
      class={cm(tableHeadVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TableCellProps = ComponentProps<typeof ark.td>

export function TableCell(props: TableCellProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.td
      data-slot="table-cell"
      class={cm(tableCellVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type TableCaptionProps = ComponentProps<typeof ark.caption>

export function TableCaption(props: TableCaptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.caption
      data-slot="table-caption"
      class={cm(tableCaptionVariants(), lprops.class)}
      {...rprops}
    />
  )
}
