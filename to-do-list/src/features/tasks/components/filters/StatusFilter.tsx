import { FilterMenu } from './FilterMenu'
import type { Option } from './FilterMenu'
import type { Status } from '../types'


const STATUS_OPTIONS: Option[] = [
    {
        isTick: false, icon: "bi bi-circle", label: "Todo",
        id: "Todo"
    },
    {
        isTick: false, icon: "bi bi-stopwatch", label: "In Progress",
        id: "In Progress"
    },
    {
        isTick: false, icon: "bi bi-question-circle", label: "Backlog",
        id: "Backlog"
    },
    {
        isTick: false, icon: "bi bi-check2-circle", label: "Done",
        id: "Done"
    },
    {
        isTick: false, icon: "bi bi-x-circle", label: "Canceled",
        id: "Canceled"
    },
] as const;

export function StatusFilter({

}: {
  
}) {
    ;
    return (
        <FilterMenu
            title  ="Status"
            options={STATUS_OPTIONS}

        />
    );
}