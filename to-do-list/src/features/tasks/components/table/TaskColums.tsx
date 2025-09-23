import React from 'react'
import type { Task } from '../types'
import { type ColumnDef } from "@tanstack/react-table"

export const columns: ColumnDef<Task>[] = [
  {
    accessorKey: "date",
    header: "Date",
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

