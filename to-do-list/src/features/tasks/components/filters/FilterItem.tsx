import { Button } from '@/components/ui/button'
import type { Option } from './FilterMenu'
import { Checkbox } from '@/components/ui/checkbox'
export const FilterItem = ({ 
    label,
    icon }: Option) => {

    return (
   
        <Button className='grid grid-cols-5 gap-0 bg-transparent text-black'>
            <Checkbox
            id = {label}
            
            />
            <i className={icon}></i>
            <div className='col-span-2 text-left'>{label}</div>
            <div >0</div>
        </Button>
    )
}
