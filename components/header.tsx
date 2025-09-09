import { LogOut } from "lucide-react";
import Link from "next/link";

import { logoutAction } from "@/actions/auth";
import { NAV_BARS } from "@/constants/navbar";
import { auth } from "@/lib/auth";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import MobileMenu from "@/components/mobile-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Header = async () => {
  const user = await auth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">
              Hi!
            </span>
          </div>
          <span className="font-bold text-xl">Blog</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          {NAV_BARS.map((x) => (
            <Link
              key={x.id}
              href={x.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {x.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          {user.isAuth ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{"Lexedev".charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">lexedev</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      ngocle.ng1001@gmail.com
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />

                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logoutAction}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={"/sign-in"}> Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href={"/sign-up"}> Sign Up</Link>
              </Button>
            </div>
          )}

          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;
