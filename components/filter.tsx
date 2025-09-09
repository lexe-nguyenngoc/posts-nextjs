"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

import { formUrlQuery } from "@/lib/url";

interface FilterProps {
  options: FilterOption[];
}

const Filter = ({ options }: FilterProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const paramsFilter = searchParams.get("filter");

  const handleUpdateParams = (value: string) => {
    const newUrl = formUrlQuery({
      paramsStr: searchParams.toString(),
      addObj: { filter: value }
    });
    router.push(newUrl);
  };

  return (
    <Select
      onValueChange={handleUpdateParams}
      value={paramsFilter || options[0].value}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a filter" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Filter</SelectLabel>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              defaultChecked={option.value === paramsFilter}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default Filter;
