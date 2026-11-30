import { ark } from "@ark-ui/solid"
import { ComponentProps, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type TableProps = ComponentProps<typeof ark.table>

export function Table(props: TableProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div data-slot="table-container" class="relative w-full overflow-x-auto">
      <ark.table
        data-slot="table"
        class={cm("w-full caption-bottom text-sm", lprops.class)}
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
      class={cm("[&_tr]:border-b", lprops.class)}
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
      class={cm("[&_tr:last-child]:border-0", lprops.class)}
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
      class={cm("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", lprops.class)}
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
      class={cm("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", lprops.class)}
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
      class={cm("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-fg [&:has([role=checkbox])]:pr-0", lprops.class)}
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
      class={cm("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", lprops.class)}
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
      class={cm("mt-4 text-sm text-muted-fg", lprops.class)}
      {...rprops}
    />
  )
}
