import React from 'react'
import { FilterMenu, type Option } from './FilterMenu'
const STATUS_OPTIONS: Option[] = [
    {
      isTick: false, icon: "bi bi-arrow-down", label: "Low",
     id:"Low"
    },
    {
      isTick: false, icon: "bi bi-arrow-right", label: "Medium",
     id:"Medium"
    },
    {
      isTick: false, icon: "bi bi-arrow-up", label: "High",
     id:"High"
    },
]

export const PriorityFilter = ({}) => {
  return (
    <FilterMenu title="Priority" options={STATUS_OPTIONS}></FilterMenu>
)
}
