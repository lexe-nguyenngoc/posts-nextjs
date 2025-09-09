"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_BARS } from "@/constants/navbar";

const MobileMenu = () => {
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
                className="block py-2 text-sm font-medium hover:text-primary transition-colors"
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
