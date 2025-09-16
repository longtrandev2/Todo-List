import type { ChangeEvent } from "react";
import { HeaderBar } from "./HeaderBar";
import { TaskToolbar } from "./TaskToolbar";
import React, { useState } from "react";
import type { Filters } from "./types";

export const TaskPage = () => {


  // const [filters, setFilters] = useState<Filters>({q:""})
    return (
    <div >
        <HeaderBar/>
        <TaskToolbar/>
    </div>
  )
}
