"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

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
  const [value, setValue] = useState<string>(paramsFilter ?? options[0].value);

  const handleUpdateParams = (value: string) => {
    setValue(value);

    const newUrl = formUrlQuery({
      paramsStr: searchParams.toString(),
      addObj: { filter: value }
    });
    router.push(newUrl);
  };

  return (
    <Select onValueChange={handleUpdateParams} value={value}>
      <SelectTrigger className="w-[180px]" aria-label="filter">
        <SelectValue placeholder="Select a filter" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Filter</SelectLabel>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default Filter;
