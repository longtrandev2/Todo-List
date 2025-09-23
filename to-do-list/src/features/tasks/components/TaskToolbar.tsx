
import { useState, type ChangeEvent } from "react"
import { StatusFilter } from "./filters/StatusFilter"
import { PriorityFilter } from "./filters/PriorityFilter"
import { TaskAdd } from "./add/TaskAddMenu"
import type { Task } from "./types"

export const TaskToolbar = ({draftTask, onAddTask, onSaveDraftTask}:
  {
   draftTask: Task |null;
   onAddTask: (task:Task)=>void;
   onSaveDraftTask: (task:Task)=>void 
  }
) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex p-2 gap-2 ">
        <StatusFilter/>
        <PriorityFilter/>
      </div>
        
        <TaskAdd draftTask = {draftTask} onAddTask = {onAddTask} onSaveDraftTask = {onSaveDraftTask}></TaskAdd>
    </div>
  )
}
