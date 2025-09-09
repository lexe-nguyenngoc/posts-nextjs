"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_BARS } from "@/constants/navbar";
import { usePathname } from "next/navigation";

const MobileMenu = () => {
  const pathName = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <X className={cn("h-5 w-5", { hidden: !isMenuOpen })} />
        <Menu className={cn("h-5 w-5", { hidden: isMenuOpen })} />
      </Button>
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background fixed left-0 right-0 top-full shadow-2xl">
          <nav className="container py-4 px-4 space-y-2">
            {NAV_BARS.map((x) => (
              <Link
                key={x.id}
                href={x.href}
                className={cn(
                  "text-sm font-medium text-gray-500 hover:text-primary transition-colors block py-2",
                  { "font-bold text-primary": x.href === pathName }
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {x.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
