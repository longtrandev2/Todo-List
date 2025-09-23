import { useState } from 'react';
import type { Option } from './FilterMenu'
import { Button } from '@/components/ui/button';

export const FilterTitle = ({options}: {options:Option[]}) => {
  const tickedFilterOptions = options.filter((option) =>{
    return option.isTick;
  })
  if(tickedFilterOptions.length == 0) return null
  const listTicked = tickedFilterOptions.length >= 3 ?  <div >{tickedFilterOptions.length} selected</div>
  : tickedFilterOptions.map((option) =>{
    return <div>{option.label}</div>
  })

  return (
    <div className='flex gap-2 items-center pl-1 border-dashed border-l-2 h-full'>{listTicked}</div>
  )
}
