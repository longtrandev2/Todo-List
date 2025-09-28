import { UserMenu } from "./UserMenu"

export const HeaderBar = ({handleLogout}: {
  handleLogout : () => void;
}) => {
  return (
    <div className="flex justify-between w-full">
        <div className="flex flex-col text-left n" >
          <span  className="text-2xl font-medium">
            Welcome back!
            </span>
            <span className="text-neutral-700">Here's a list of your tasks for this month.</span>
            </div>
        <UserMenu handleLogout = {handleLogout} />
      
    </div>
  )
}
