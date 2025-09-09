import { Search } from "lucide-react";
import React from "react";
import Link from "next/link";

import { Button } from "./ui/button";

interface DataRendererProps<T> {
  data?: T[];
  empty: {
    message: string;
    button?: { href: string; label: string };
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

        {empty.button && (
          <Button variant="outline" asChild>
            <Link href={empty.button.href} className="w-full">
              {empty.button.label}
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
};

export default DataRenderer;
