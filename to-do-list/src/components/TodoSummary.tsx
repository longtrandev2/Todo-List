import { CardContent } from './ui/card'
type Props = {
    todoDone: number;
    todoOnProgress: number;
}
export const TodoSummary = ({todoDone, todoOnProgress}: Props) => {
  return (
     <div className= "flex w-full max-w-sm gap-2">
         <CardContent className="flex-1 text-left pl-1 border-2">
         Todo Done : {todoDone}
         </CardContent>
        <CardContent className="flex-1 text-left pl-1 border-2">
         Todo on progress : {todoOnProgress}
         </CardContent>
         </div>
  )
}
