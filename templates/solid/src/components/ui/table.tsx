import { ark } from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export const tableContainerVariants = cva("<< cm_table_container_cva >>")

export const tableVariants = cva("<< cm_table_cva >>")

export const tableHeaderVariants = cva("<< cm_table_header_cva >>")

export const tableBodyVariants = cva("<< cm_table_body_cva >>")

export const tableFooterVariants = cva("<< cm_table_footer_cva >>")

export const tableRowVariants = cva("<< cm_table_row_cva >>")

export const tableHeadVariants = cva("<< cm_table_head_cva >>")

export const tableCellVariants = cva("<< cm_table_cell_cva >>")

export const tableCaptionVariants = cva("<< cm_table_caption_cva >>")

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
