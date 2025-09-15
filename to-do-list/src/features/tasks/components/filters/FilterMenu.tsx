import { useState } from "react";
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import { PopoverContent } from "@radix-ui/react-popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterItem } from "./FilterItem";
import { Label } from "@radix-ui/react-dropdown-menu";
export type Option = {
  label : string;
  icon ?: string;
}

export type FilterMenuProps = {
  label: string;
  options: Option[];
};

// const activeText  = Array.isArray(value) ? value.join(", ") : value;

export const FilterMenu = ({label, options} :FilterMenuProps) => {
  const filterList  = options.map((option) => {
    return <FilterItem label={option.label} icon = {option.icon}></FilterItem>
  })

  return (
        <Popover>
            <PopoverTrigger asChild >
                  <Button className="!border-dashed !border-neutral-400">{label}</Button>
            </PopoverTrigger>
            <PopoverContent side="bottom" align="start" className="border-2 rounded-md">
              <Input placeholder={label} 
                className="rounded-b-[0] focus-visible:right-0 focus-visible:border-none"></Input>
              
              <div className="grid gap-1">
              {filterList}
              </div>
            </PopoverContent>
        </Popover>
  )
}
