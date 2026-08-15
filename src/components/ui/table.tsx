"use client"

import * as React from "react"
import { HTMLMotionProps, motion } from "framer-motion"

import { cn } from "@/lib/utils"

const ROW_STAGGER = 0.05
const ROW_DURATION = 0.35

const rowInitial = { opacity: 0, y: 10, filter: "blur(3px)" }
const rowAnimate = { opacity: 1, y: 0, filter: "blur(0px)" }

type TableProps = React.ComponentProps<"table"> & {
  /** When false, rows render without motion (e.g. live-updating lists). */
  animated?: boolean
}

const TableAnimationContext = React.createContext(true)

function Table({ className, animated = true, ...props }: TableProps) {
  if (!animated) {
    return (
      <TableAnimationContext.Provider value={false}>
        <div
          data-slot="table-container"
          className="relative w-full overflow-x-auto"
        >
          <table
            data-slot="table"
            className={cn("w-full caption-bottom text-sm", className)}
            {...props}
          />
        </div>
      </TableAnimationContext.Provider>
    )
  }

  return (
    <TableAnimationContext.Provider value={true}>
      <motion.div
        data-slot="table-container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full overflow-x-auto"
      >
        <table
          data-slot="table"
          className={cn("w-full caption-bottom text-sm", className)}
          {...props}
        />
      </motion.div>
    </TableAnimationContext.Provider>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({
  className,
  children,
  ...props
}: React.ComponentProps<"tbody">) {
  const animated = React.useContext(TableAnimationContext)

  const content = React.Children.map(children, (child, index) => {
    if (!animated || !React.isValidElement(child)) {
      return child
    }

    if (child.type === TableRow) {
      return React.cloneElement(
        child as React.ReactElement<TableRowProps>,
        {
          staggerIndex:
            (child.props as TableRowProps).staggerIndex ?? index,
        }
      )
    }

    return child
  })

  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    >
      {content}
    </tbody>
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

type TableRowProps = HTMLMotionProps<"tr"> & {
  animated?: boolean
  /** Stagger delay index for row entrance (auto-set by TableBody). */
  staggerIndex?: number
}

function TableRow({
  className,
  animated,
  staggerIndex = 0,
  ...props
}: TableRowProps) {
  const contextAnimated = React.useContext(TableAnimationContext)
  const shouldAnimate = animated ?? contextAnimated

  if (!shouldAnimate) {
    return (
      <tr
        data-slot="table-row"
        className={cn(
          "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
          className
        )}
        {...(props as React.ComponentProps<"tr">)}
      />
    )
  }

  return (
    <motion.tr
      data-slot="table-row"
      initial={rowInitial}
      animate={rowAnimate}
      transition={{
        duration: ROW_DURATION,
        delay: staggerIndex * ROW_STAGGER,
        ease: "easeOut",
      }}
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
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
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
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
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

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
