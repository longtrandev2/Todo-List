import React from 'react'
import type { Task } from '../types'
import { type ColumnDef } from "@tanstack/react-table"
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'

export const columns: ColumnDef<Task>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "date",
    header: ({column} ) => {
      return (
        <Button
        variant="ghost"
        onClick={()=> column.toggleSorting(column.getIsSorted() == "asc")}
        >

        </Button>
      )
    }
  },
  {
    accessorKey: "title",
    header: "Title",
  },
   {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
   {
    accessorKey: "priority",
    header: "Priority",
  },

]

