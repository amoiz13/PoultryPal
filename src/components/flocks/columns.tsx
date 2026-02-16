"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Flock } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Archive, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { format, parseISO } from "date-fns"

export const columns: ColumnDef<Flock>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      const variant = status === 'active' ? 'default' : 'secondary'
      const customClass = status === 'active' ? 'bg-green-600 hover:bg-green-700 text-white' : ''
      return <Badge variant={variant} className={customClass}>{status}</Badge>
    },
  },
  {
    accessorKey: "startDate",
    header: "Start Date",
    cell: ({ row }) => format(parseISO(row.getValue("startDate")), "PPP"),
  },
  {
    accessorKey: "initialBirdCount",
    header: "Initial Birds",
    cell: ({ row }) => row.getValue("initialBirdCount")?.toLocaleString(),
  },
  {
    accessorKey: "currentBirdCount",
    header: "Current Birds",
    cell: ({ row }) => row.getValue("currentBirdCount")?.toLocaleString(),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const flock = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => alert(`Viewing ${flock.name}`)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            {flock.status === "active" && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => alert(`Archiving ${flock.name}`)}
                  className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                >
                  <Archive className="mr-2 h-4 w-4" />
                  Archive Flock
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
