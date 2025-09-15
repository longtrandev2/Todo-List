import './App.css'
import { HeaderBar } from './features/tasks/components/HeaderBar';
import { TaskPage } from './features/tasks/components/TaskPage';
export type TodoType = {
  id: string;
  name: string;
  isDone: boolean
}
function App() {
 
  return (
    <div className='"flex flex-col w-full max-w-9/12 items-center gap-2 border-2 rounded-2xl p-3 "'>
      <TaskPage/>
    </div>   
  )
}

export default App
