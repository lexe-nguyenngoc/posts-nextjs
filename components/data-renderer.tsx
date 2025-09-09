import { Search } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";

interface DataRendererProps<T> {
  data?: T[];
  empty: {
    message: string;
  };
  render: (data: T[]) => React.ReactNode;
}

const DataRenderer = <T,>({ data, empty, render }: DataRendererProps<T>) => {
  if (data && data.length > 0) return render(data);

  return (
    <div className="text-center py-16">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <Search className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No posts found
          </h3>
          <p className="text-muted-foreground"> {empty.message}</p>
        </div>
        <div className="space-y-3">
          <Button variant="outline" asChild>
            <Link href="/" className="w-full">
              Clear search and show all posts
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DataRenderer;
