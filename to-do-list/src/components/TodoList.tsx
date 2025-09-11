import type { TodoType } from "@/App"
import { TodoItem } from "./TodoItem"

export const TodoList = ({todoList, updateIsDone, onRemoveBtnClick} :{
  todoList : TodoType[];
  updateIsDone: (todoId : string) => void
  onRemoveBtnClick: (todoId : string) => void
}) => {
  return (
      <div className="w-full">
     {
      todoList.map((todo) =>{
        return <TodoItem key = {todo.id} name = {todo.name} isDone = {todo.isDone} updateIsDone={updateIsDone} todoId={todo.id} onRemoveBtnClick = {onRemoveBtnClick}/>
      })
     }
      </div>
  )
}
