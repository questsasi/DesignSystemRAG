import * as React from "react"
import { cn } from "cn"

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-12 px-3 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-3 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

type TableColumn<Row> = {
  key: Extract<keyof Row, string>
  header: React.ReactNode
  align?: "left" | "center" | "right"
  /** Applies to the column's body cells. */
  className?: string
  /** Shows something other than the plain value. */
  render?: (row: Row) => React.ReactNode
}

type TableProps<Row extends object> = Omit<
  React.ComponentProps<"table">,
  "children"
> & {
  columns: TableColumn<Row>[]
  rows: Row[]
  /** The field that identifies a row. Defaults to the row's position. */
  rowKey?: Extract<keyof Row, string>
  caption?: React.ReactNode
  /** A footer row, by column key. */
  footer?: Partial<Record<Extract<keyof Row, string>, React.ReactNode>>
}

const alignClasses = {
  left: "",
  center: "text-center",
  right: "text-right tabular-nums",
}

function Table<Row extends object>({
  columns,
  rows,
  rowKey,
  caption,
  footer,
  className,
  ...props
}: TableProps<Row>) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      >
        {caption && <TableCaption>{caption}</TableCaption>}
        <TableHeader>
          <TableRow>
            {columns.map(({ key, header, align = "left" }) => (
              <TableHead key={key} className={alignClasses[align]}>
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={rowKey ? String(row[rowKey]) : index}>
              {columns.map(({ key, align = "left", className, render }) => (
                <TableCell
                  key={key}
                  className={cn(alignClasses[align], className)}
                >
                  {render ? render(row) : (row[key] as React.ReactNode)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
        {footer && (
          <TableFooter>
            <TableRow>
              {columns.map(({ key, align = "left" }) => (
                <TableCell key={key} className={alignClasses[align]}>
                  {footer[key]}
                </TableCell>
              ))}
            </TableRow>
          </TableFooter>
        )}
      </table>
    </div>
  )
}

export { Table }
