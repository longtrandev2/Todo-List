import { FilterMenu } from './FilterMenu'
import type { Option } from './FilterMenu'
import type { Status } from '../types'


const STATUS_OPTIONS: Option[] = [
    {icon:"bi bi-question-circle", label: "Backlog" },
    {icon:"bi bi-circle", label: "Todo" },
    {icon:"bi bi-stopwatch", label: "In Progress" },
    {icon:"bi bi-check2-circle", label: "Done" },
    {icon:"bi bi-x-circle", label: "Canceled" },
]

export function StatusFilter({

}: {
  
}) {
    ;
    return (
        <FilterMenu
            label="Status"
            options={STATUS_OPTIONS}
        />
    );
}