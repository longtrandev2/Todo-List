// src/features/tasks/TaskPage.tsx
import { useEffect, useState } from "react";
import { HeaderBar } from "./HeaderBar";
import { TaskToolbar } from "./TaskToolbar";
import { TaskTable } from "./table/TaskTable";
import { columns } from "./table/TaskColums";
import type { Task } from "./types";
import { getTasks, createTask, updateTask, deleteTask } from "@/api/tasks";
import { getToken } from "@/lib/http";
import {LoginForm} from "@/features/auth/LoginForm"
import {login, logout, register} from "@/api/auth"
import { AuthForm } from "@/features/auth/AuthForm";

//
import type { LoginInput, RegisterInput } from "@/features/auth/types";
import { validateEmail, validateRegister } from "@/lib/validator";
import { toast } from "sonner";
export const TaskPage = () => {
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [draftTask, setDraftTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(getToken());

  const handleLogin = async ({username, password} : LoginInput) => {
    try {
      const t = await login({username, password});
      setToken(t);
      toast.success("Successful login")
    } catch (e) {
      toast.error("Wrong username or password!")
    }
  };

  const handleRegister = async ({email, username, password, confirmPassword} : RegisterInput) => {
    const check = validateRegister({email, username, password, confirmPassword});
    console.log(check)
     if (check) {
      toast.warning(check);
      return;
  }
    try { 
      const t = await register({email,username, password,confirmPassword});
      toast.success("Successful register")
    } catch (e) {
      // user exist
      toast.error("User existed, try again")
    }
  };
  
  
  const handleLogout = () => {
    console.log("logout");
    logout();
    setToken(null);
  };

  useEffect(() => {
    if (!token) return; 
    (async () => {
      setLoading(true);
      try {
        const rows = await getTasks();
        setTaskList(rows);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  const onAddTask = async (task: Task) => {
    const created = await createTask(task);
    setTaskList(prev => [created, ...prev]);
    setDraftTask(null);
  };

  const onEditTask = async (task: Task) => {
    const updated = await updateTask(task);
    setTaskList(prev => prev.map(t => (t.id === updated.id ? updated : t)));
  };

  const onDeleteTask = async (id: string) => {
    await deleteTask(id);
    setTaskList(prev => prev.filter(t => t.id !== id));
  };

  const onSaveDraftTask = (task: Task) => setDraftTask(task);

  // render tuỳ theo token
  if (!token) {
    return (
     
        <AuthForm onLogin ={handleLogin} 
                  onRegister = {handleRegister}
           
        />
    );
  }

  return (
    <div className="p-6">
      <HeaderBar handleLogout={handleLogout} />
      <TaskToolbar
        draftTask={draftTask}
        onAddTask={onAddTask}
        onSaveDraftTask={onSaveDraftTask}
      />
      {loading ? (
        <div>Loading...</div>
      ) : (
        <TaskTable columns={columns} data={taskList} />
      )}
    </div>
  );
};