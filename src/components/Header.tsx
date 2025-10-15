import { useState, useEffect } from "react";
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
import arcliumLogo from "@/assets/arcliumLogo.png";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { ProfileDialog } from "./ProfileDialog";

export const Header = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getUserInitials = () => {
    if (!user?.email) return "U";
    return user.email.substring(0, 2).toUpperCase();
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl transition-all duration-500">
      <div className="container flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="group flex items-center space-x-3 transition-all duration-300 hover:scale-105">
          <div className="relative">
            <Link to="/">
              <img
                src={arcliumLogo}
                alt="Arclium"
                className="h-16 w-16 transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_20px_rgba(147,51,234,0.5)]"
              />
            </Link>
          </div>
        </div>

        {/* Navigation Links - Show only when not authenticated */}
        {!user && (
          <nav className="hidden items-center space-x-8 md:flex">
            <a href="/" className="text-foreground/70 transition-colors hover:text-foreground">
              Home
            </a>
            <a href="#features" className="text-foreground/70 transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#pricing" className="text-foreground/70 transition-colors hover:text-foreground">
              Pricing
            </a>
            <a href="/#resources" className="text-foreground/70 transition-colors hover:text-foreground">
              Resources
            </a>
            <a href="#faq" className="text-foreground/70 transition-colors hover:text-foreground">
              FAQ
            </a>
          </nav>
        )}

        {/* Auth Buttons - Show when not authenticated */}
        {!user && (
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild className="text-foreground">
              <Link to="/auth?mode=signin">Sign In</Link>
            </Button>
            <Button asChild className="bg-primary text-primary-foreground">
              <Link to="/auth?mode=signup">Sign Up</Link>
            </Button>
          </div>
        )}

        {/* Profile Dropdown - Show when authenticated */}
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                  <AvatarFallback className="bg-secondary text-foreground">{getUserInitials()}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 border-border bg-popover" align="end" forceMount>
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium text-foreground">User</p>
                  <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem 
                className="cursor-pointer text-foreground hover:bg-secondary" 
                onClick={() => setProfileDialogOpen(true)}
              >
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-foreground hover:bg-secondary" asChild>
                <Link to="/dashboard">
                  <User className="mr-2 h-4 w-4" />
                  Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-foreground hover:bg-secondary" asChild>
                <Link to="/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-foreground hover:bg-secondary" asChild>
                <Link to="/subscription">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Subscription
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem
                className="cursor-pointer text-destructive hover:bg-destructive/10"
                onClick={handleSignOut}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <ProfileDialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen} />
      </div>
    </header>
  );
};
