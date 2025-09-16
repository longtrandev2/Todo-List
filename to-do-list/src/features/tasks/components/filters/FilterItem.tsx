import { Button } from '@/components/ui/button'
import type { Option } from './FilterMenu'
import { Checkbox } from '@/components/ui/checkbox'
export const FilterItem = ({
    option,
    onTickChange
}:{
    option:Option;
    onTickChange: (id: string) => void
} 
) => {

    return (

        <label className='p-1 grid grid-cols-5 gap-0 bg-transparent text-black hover:bg-blue-300 items-center' >
            
                <Checkbox
                    id={option.label}
                    checked = {option.isTick}
                    onCheckedChange={()=>{
                        onTickChange(option.id)
                    }}
                />
                <i className={option.icon}></i>
                <div className='col-span-2 text-left'>{option.label}</div>
                <div >  </div>
        </label>
    )
}
