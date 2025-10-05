import { useState } from "react";
import { User, Settings, CreditCard, LogOut, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import scribeLogo from "@/assets/synopboost-logo.png";
import { Link } from "react-router-dom";
export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur transition-all duration-500 supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="group flex items-center space-x-3 transition-all duration-300 hover:scale-105">
          <div className="relative">
            <img
              src={scribeLogo}
              alt="Scribe"
              className="group-hover:drop-shadow-glow h-16 w-16 transition-all duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 h-16 w-16 rounded-full bg-gradient-primary opacity-0 blur-sm transition-all duration-500 group-hover:opacity-40"></div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden items-center space-x-8 md:flex">
          <a href="/" className="text-foreground/70 transition-colors hover:text-foreground">
            Home
          </a>
          <a
            href="#features"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            Features
          </a>
          <a href="#pricing" className="text-foreground/70 transition-colors hover:text-foreground">
            Pricing
          </a>
          <a
            href="#resources"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            Resources
          </a>
          <a href="#faq" className="text-foreground/70 transition-colors hover:text-foreground">
            FAQ
          </a>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" asChild className="text-foreground">
            <Link to="/auth?mode=signin">Sign In</Link>
          </Button>
          <Button asChild className="bg-primary text-primary-foreground">
            <Link to="/auth?mode=signup">Sign Up</Link>
          </Button>
        </div>

        {/* Profile Dropdown - Hidden until authentication is implemented */}
        <div className="hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                  <AvatarFallback className="bg-secondary text-foreground">AU</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 border-border bg-popover" align="end" forceMount>
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium text-foreground">Author User</p>
                  <p className="w-[200px] truncate text-sm text-muted-foreground">
                    author@example.com
                  </p>
                </div>
              </div>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem className="cursor-pointer text-foreground hover:bg-secondary">
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-foreground hover:bg-secondary">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-foreground hover:bg-secondary">
                <CreditCard className="mr-2 h-4 w-4" />
                Subscription
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem className="cursor-pointer text-destructive hover:bg-destructive/10">
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
