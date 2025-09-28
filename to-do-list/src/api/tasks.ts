import { http } from "../lib/http";
import type { Task } from "@/features/tasks/components/types";

const toYMD = (s?: string) => (s ? s.slice(0,10) : "");
const mapFromServer = (r: any): Task => {
  let description = r.description ?? "";
  let status: Task["status"] = "Todo";
  let priority: Task["priority"] = "Medium";

  if (typeof r.description === "string") {
    try {
      const parsed = JSON.parse(r.description);
      if (parsed.text) description = parsed.text;
      if (parsed.status) status = parsed.status;
      if (parsed.priority) priority = parsed.priority;  
    } catch {
    }
  }

  return {
    id: String(r.id),
    title: r.title,
    description,
    date: toYMD(r.dueDate ?? r.date),
    status,
    priority,
  };
};
//Chuẩn hóa data gửi cho BE
const mapToServer = (t: Task) => ({
  title: t.title,
  description:JSON.stringify({
    text: t.description,
    status: t.status,
    priority: t.priority,
  }),
  dueDate: t.date,              
  categoryId: 1
});

export async function getTasks(): Promise<Task[]> {
  const rows = await http("/api/tasks/myTasks", { method: "GET" });
  return Array.isArray(rows) ? rows.map(mapFromServer) : [];
}
export async function createTask(t: Task): Promise<Task> {
  const created = await http("/api/tasks", {
    method: "POST",
    body: JSON.stringify(mapToServer(t)),
  });
  return mapFromServer(created);
}
export async function updateTask(t: Task): Promise<Task> {
  const updated = await http(`/api/tasks/${t.id}`, {
    method: "PUT", 
    body: JSON.stringify(mapToServer(t)),
  });
  return mapFromServer(updated);
}

export async function deleteTask(id: string): Promise<void> {
  await http(`/api/tasks/${id}`, { method: "DELETE" });
}