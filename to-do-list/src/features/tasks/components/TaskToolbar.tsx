
import { useState, type ChangeEvent } from "react"
import { StatusFilter } from "./filters/StatusFilter"
import { PriorityFilter } from "./filters/PriorityFilter"


export const TaskToolbar = () => {
  return (
    <div className="flex p-2 gap-2">
        <StatusFilter  >
          
        </StatusFilter>
        <PriorityFilter>
          
        </PriorityFilter>
    </div>
  )
}
