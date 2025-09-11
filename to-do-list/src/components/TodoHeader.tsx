import { Input } from './ui/input'
import { Button } from './ui/button'
import type { ChangeEvent } from 'react';

type Props = {
    newTodoString: string;
  onNewTodoChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onAddingBtnClick: () => void
}
export const TodoHeader = ({
  newTodoString,
  onNewTodoChange,
  onAddingBtnClick
}: Props ) => {
  return (
    <>
       <div className="">
        MY TO DO LIST
      </div>
      <div className= "flex w-full max-w-sm items-center"> 
      <Input type="text" placeholder="To do"  value={newTodoString} onChange={onNewTodoChange}/>
      <Button type="submit" variant="outline" onClick={onAddingBtnClick}>
        Add
      </Button>
      </div>
    </>
  )
}
