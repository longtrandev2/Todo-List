import { Button } from "./ui/button"
export const TodoItem = ({
  todoId,
  name,
  isDone,
  updateIsDone,
  onRemoveBtnClick
}: {
  todoId: string;
  name: string;
  isDone: boolean;
  updateIsDone: (todoId: string) => void;
  onRemoveBtnClick: (todoId: string) => void;
}) => {
  return (
    <div className={`flex justify-between w-full ${isDone ? "bg-green-400" : "bg-transparent"} `}>
      <Button variant="ghost" className="text-left text-black flex justify-between ">
        <div>{name}</div>

      </Button>

      <div>
        <Button variant="ghost" className="bg-transparent text-black hover:bg-green-300" onClick={() => {
          updateIsDone(todoId)
        }}>
          <i className="bi bi-check2 "></i>
        </Button>
        <Button variant="ghost" className="bg-transparent text-black hover:bg-red-300" onClick={() => {
          onRemoveBtnClick(todoId)
        }}>
          <i className="bi bi-x"></i>
        </Button>
      </div>

    </div>

  )
}
