import { useState, type ChangeEvent } from "react";
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import { PopoverContent } from "@radix-ui/react-popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterItem } from "./FilterItem";
import { Label } from "@radix-ui/react-dropdown-menu";
import { v4 as uuidv4 } from 'uuid'
import { FilterTitle } from "./FilterTitle";
export type Option = {
  label: string;
  icon: string;
  isTick: boolean;
  id: string;
}

export type FilterMenuProps = {
  title: string;
  options: Option[];
};

// const activeText  = Array.isArray(value) ? value.join(", ") : value;

export const FilterMenu = ({ title, options }: FilterMenuProps) => {
  const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchFilter(e.target.value)
  }

  const onOpenMenu =  () =>{
    setSearchFilter("")
  }
  
  const onTickChange = (idOption : string) =>{
    console.log(idOption)
    setFilterOptions((prevState) =>{
        return prevState.map((option)=>{
          if(option.id === idOption){ 
          
            return {...option, isTick: !option.isTick};
          }
            return option;
        })
    })
  }

  const [searchFilter, setSearchFilter] = useState("");
  const [filterOptions, setFilterOptions] = useState(options);
  const visibleOption = filterOptions.filter((option) => {
    return option.label.toLowerCase().includes(searchFilter.toLowerCase());
  })
  const filterList = visibleOption.map((option) => {
    return <FilterItem key={option.label} option={option} onTickChange={onTickChange} ></FilterItem>
  })


  return (
    <Popover>
      <PopoverTrigger asChild >
        <Button className="border-dashed border-2 " variant="ghost" onClick={onOpenMenu}>
          <div className="flex gap-1 items-center">
          <i className="bi bi-plus-circle"></i>
          {title}
            <FilterTitle options = {filterOptions}></FilterTitle>
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent side="bottom" sideOffset={3} align="start" className="border-2 rounded-md">
        <div className="flex justify-between">
          {/* <i className="bi bi-search"></i> */}

          <Input placeholder={title}
            className="rounded-b-[0]  
                focus-visible:ring-0
                focus-visible:ring-offset-0
                border-0"
            onChange={onSearchChange}>

          </Input>

        </div>
        <div className="grid gap-1">
          {filterList}
        </div>
      </PopoverContent>
    </Popover>
  )
}
