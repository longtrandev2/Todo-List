import { useEffect, useState, type ChangeEvent } from 'react'
import './App.css'
import { CardContent } from './components/ui/card'
import { v4 as uuidv4 } from 'uuid';
import { TodoHeader } from './components/TodoHeader'
import { TodoList } from './components/TodoList';
import { TodoSummary } from './components/TodoSummary';
export type TodoType = {
  id: string;
  name: string;
  isDone: boolean
}
function App() {
  const [todoList, setTodoList] = useState<TodoType[]>(() =>{

    const savedTodoList = JSON.parse(localStorage.getItem('todoList') ?? "[]");
    // if(savedTodoList.length) 
    return savedTodoList
  }
  );

  const [newTodoString, setNewTodoString] = useState('')

  const [todoDone, setTodoDone] = useState(todoList.filter(todo => todo.isDone).length)
  const [todoOnProgress, setTodoProgress] = useState(todoList.length);

  useEffect(() => {
  const done = todoList.filter(todo => todo.isDone).length;
  const onProgress = todoList.length - done;
  setTodoDone(done);
  setTodoProgress(onProgress);
  localStorage.setItem('todoList',JSON.stringify(todoList)) 
  }, [todoList])

  const onNewTodoChange = (e : ChangeEvent<HTMLInputElement>) => {
    setNewTodoString(e.target.value)
  }

  const onAddingBtnClick = () =>{
    console.log('add')
    const newTodoItem : TodoType =  {
      id: uuidv4() ,
      name: newTodoString,
      isDone: false,
    }
    setTodoList([newTodoItem, ...todoList])
    setNewTodoString('')
  }
  
  const onRemoveBtnClick  = (todoId: string) => {
    console.log('remove')
    setTodoList((prevState) => {
        return prevState.filter((todo) => todo.id !== todoId)
    })
  }

  const updateIsDone = (todoId : string) => {
    setTodoList((prevState) =>{
      return prevState.map((todo) => {
        if(todo.id === todoId){
          return {...todo, isDone : !todo.isDone};
        }
        return todo;
      })
    })
  }
  return (
    <>
    <div className="flex flex-col w-full max-w-sm items-center gap-2">
      <TodoHeader
      newTodoString= {newTodoString}
      onNewTodoChange={onNewTodoChange}
      onAddingBtnClick={onAddingBtnClick}
      />
    <TodoSummary todoDone = {todoDone} todoOnProgress= {todoOnProgress}/>
{/* Item */}
    <TodoList todoList = {todoList} updateIsDone = {updateIsDone} onRemoveBtnClick = {onRemoveBtnClick}/>
    </div>    </>
  )
}

export default App
