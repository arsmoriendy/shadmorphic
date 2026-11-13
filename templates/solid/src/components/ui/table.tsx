import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type TableProps = ComponentProps<typeof ark.table>

export function Table(props: TableProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div data-slot="table-container" class="<< cm_table_container_cva >>">
      <ark.table
        data-slot="table"
        class={cm("<< cm_table_cva >>", lprops.class)}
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
      class={cm("<< cm_table_header_cva >>", lprops.class)}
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
      class={cm("<< cm_table_body_cva >>", lprops.class)}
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
      class={cm("<< cm_table_footer_cva >>", lprops.class)}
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
      class={cm("<< cm_table_row_cva >>", lprops.class)}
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
      class={cm("<< cm_table_head_cva >>", lprops.class)}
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
      class={cm("<< cm_table_cell_cva >>", lprops.class)}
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
      class={cm("<< cm_table_caption_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
