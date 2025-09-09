"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import { formUrlQuery } from "@/lib/url";

import { Input } from "./ui/input";

interface LocalSearchProps {
  route: string;
}

const LocalSearch = ({ route }: LocalSearchProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("search") || "";

  const debouncedRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearchChange = (value: string) => {
    if (debouncedRef.current) {
      clearTimeout(debouncedRef.current);
      debouncedRef.current = null;
    }

    debouncedRef.current = setTimeout(() => {
      if (value) {
        const newUrl = formUrlQuery({
          paramsStr: searchParams.toString(),
          addObj: {
            search: value
          },
          removeKeys: ["page"]
        });

        router.push(newUrl, { scroll: false });
        return;
      }

      if (pathname === route) {
        const newUrl = formUrlQuery({
          paramsStr: searchParams.toString(),
          removeKeys: ["search"]
        });
        router.push(newUrl, { scroll: false });
      }
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (debouncedRef.current) {
        clearTimeout(debouncedRef.current);
        debouncedRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
      <Input
        type="text"
        placeholder="Search posts by title, or content..."
        defaultValue={query}
        onChange={(e) => handleSearchChange(e.target.value)}
        className="pl-10 bg-background border-border"
      />
    </div>
  );
};

export default LocalSearch;
