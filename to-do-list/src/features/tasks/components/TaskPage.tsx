import { HeaderBar } from "./HeaderBar";
import { TaskToolbar } from "./TaskToolbar";
import { TaskTable } from "./table/TaskTable";
import { columns } from "./table/TaskColums";
import React, { useState } from "react";
import type { Task } from "./types";
import { v4 as uuidv4 } from "uuid";

export const TaskPage = () => {
  const [taskList, setTaskList] = useState<Task[]>([
    {
      id: "1",
      date: "2025-01-01",
      title: "Database",
      description: "Viết lc đồ E-R",
      status: "Todo",
      priority: "High",
    },
  ]);

  const [draftTask, setDraftTask] = useState<Task | null>(null);

  // Cha nhận task mới từ con
  const onAddTask = (task: Task) => {
    const withId = { ...task, id: uuidv4() }; // cấp id mới
    setTaskList((prev) => [withId, ...prev]);
    setDraftTask(null); // clear draft sau khi add
  };

  // Lưu draft (dùng khi bấm Save Draft trong Dialog)
  const onSaveDraftTask = (task: Task) => {
    setDraftTask(task);
  };

  return (
    <div>
      <HeaderBar />
      <TaskToolbar
        draftTask={draftTask}
        onAddTask={onAddTask}
        onSaveDraftTask={onSaveDraftTask}
      />
      <TaskTable columns={columns} data={taskList} />
    </div>
  );
};
