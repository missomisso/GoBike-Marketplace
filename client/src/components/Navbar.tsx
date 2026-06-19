import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Search, Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const userInitials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() ||
      user.email?.[0]?.toUpperCase() ||
      "U"
    : "U";

  function handleSearch(value: string) {
    if (value.trim()) {
      setLocation(`/browse?search=${encodeURIComponent(value.trim())}`);
      setMobileOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border" data-testid="navbar">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4">
          <Link
            href="/"
            className="text-xl font-bold text-foreground flex-none"
            data-testid="link-home"
          >
            BikeSwap
          </Link>

          <nav className="hidden md:flex items-center gap-1 flex-none">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/browse")}
              data-testid="link-browse"
            >
              Browse
            </Button>
          </nav>

          <div className="hidden md:flex flex-1 max-w-sm">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search bikes, brands..."
                className="w-full pl-9 bg-muted/60 border-transparent focus-visible:bg-background focus-visible:border-input"
                data-testid="input-header-search"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch((e.target as HTMLInputElement).value);
                  }
                }}
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2 flex-none">
            {isLoading ? null : isAuthenticated ? (
              <>
                <Button
                  size="sm"
                  className="hidden sm:inline-flex bg-accent text-accent-foreground"
                  onClick={() => setLocation("/create")}
                  data-testid="button-sell"
                >
                  Sell your bike
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      data-testid="button-user-menu"
                    >
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user?.profileImageUrl || undefined} />
                        <AvatarFallback className="text-xs bg-accent text-accent-foreground">
                          {userInitials}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem
                      onClick={() => setLocation("/my-listings")}
                      data-testid="menu-my-listings"
                    >
                      My Listings
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setLocation("/messages")}
                      data-testid="menu-messages"
                    >
                      Messages
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => setLocation("/admin")}
                          data-testid="menu-admin"
                        >
                          Admin Dashboard
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => (window.location.href = "/api/logout")}
                      data-testid="menu-sign-out"
                    >
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => (window.location.href = "/api/login")}
                  data-testid="button-login"
                >
                  Log in
                </Button>
                <Button
                  size="sm"
                  onClick={() => (window.location.href = "/api/login")}
                  data-testid="button-signup"
                >
                  Sign up
                </Button>
              </>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-border space-y-1" data-testid="mobile-menu">
            <div className="relative px-1 pb-2">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search bikes..."
                className="w-full pl-9"
                data-testid="input-mobile-search"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch((e.target as HTMLInputElement).value);
                  }
                }}
              />
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => { setLocation("/browse"); setMobileOpen(false); }}
              data-testid="mobile-link-browse"
            >
              Browse bikes
            </Button>
            {isAuthenticated ? (
              <>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => { setLocation("/create"); setMobileOpen(false); }}
                  data-testid="mobile-link-sell"
                >
                  Sell your bike
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => { setLocation("/my-listings"); setMobileOpen(false); }}
                  data-testid="mobile-link-my-listings"
                >
                  My Listings
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => { setLocation("/messages"); setMobileOpen(false); }}
                  data-testid="mobile-link-messages"
                >
                  Messages
                </Button>
                {isAdmin && (
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => { setLocation("/admin"); setMobileOpen(false); }}
                    data-testid="mobile-link-admin"
                  >
                    Admin
                  </Button>
                )}
                <Button
                  variant="ghost"
                  className="w-full justify-start text-muted-foreground"
                  onClick={() => (window.location.href = "/api/logout")}
                  data-testid="mobile-link-signout"
                >
                  Sign out
                </Button>
              </>
            ) : (
              <Button
                className="w-full mt-1 bg-accent text-accent-foreground"
                onClick={() => (window.location.href = "/api/login")}
                data-testid="mobile-link-login"
              >
                Log in / Sign up
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
