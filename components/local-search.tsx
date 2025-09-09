"use client";

import { BrushCleaning, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { formUrlQuery } from "@/lib/url";
import { cn } from "@/lib/utils";

import { Input } from "./ui/input";

const LocalSearch = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("search") || "";

  const [searchQuery, setSearchQuery] = useState(query);

  const handleCleanSearch = () => {
    const newUrl = formUrlQuery({
      paramsStr: searchParams.toString(),
      removeKeys: ["search"]
    });

    router.push(newUrl, { scroll: false });
    return;
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery) {
        const newUrl = formUrlQuery({
          paramsStr: searchParams.toString(),
          addObj: {
            search: searchQuery
          },
          removeKeys: ["page", "limit"]
        });

        router.push(newUrl, { scroll: false });
        return;
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, router, searchParams, pathname]);

  useEffect(() => {
    setSearchQuery(query);
  }, [query]);

  return (
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
      <Input
        type="text"
        placeholder="Search posts by title, or content..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pl-10 bg-background border-border"
      />
      <BrushCleaning
        className={cn(
          "absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer h-0 w-0",
          { "h-4 w-4": searchQuery }
        )}
        onClick={handleCleanSearch}
      />
    </div>
  );
};

export default LocalSearch;
