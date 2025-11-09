import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Bell, MessageSquare, User, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";

export default function Header() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, isLoading, isAdmin } = useAuth();

  const { data: unreadCount } = useQuery<{ count: number }>({
    queryKey: ["/api/notifications/unread-count"],
    enabled: isAuthenticated,
  });

  const userInitials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() ||
      user.email?.[0]?.toUpperCase() ||
      "U"
    : "U";

  return (
    <header
      className="border-b sticky top-0 z-50"
      style={{ backgroundColor: "#f67f00" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          <div className="flex items-center flex-shrink-0">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-bold text-foreground hover-elevate active-elevate-2 rounded-md px-2 py-1"
              data-testid="link-home"
            >
              BikeSwap
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-md">
            <Input
              type="search"
              placeholder="Search for bikes..."
              className="w-full"
              data-testid="input-search"
            />
          </div>

          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-md bg-muted/20 animate-pulse" />
            </div>
          ) : isAuthenticated && user ? (
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:text-foreground"
                data-testid="button-sell"
                onClick={() => setLocation("/create")}
              >
                <Plus className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex text-foreground hover:text-foreground"
                data-testid="button-search"
                onClick={() => console.log("Search clicked")}
              >
                <Search className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="relative text-foreground hover:text-foreground"
                data-testid="button-notifications"
                onClick={() => setLocation("/notifications")}
              >
                <Bell className="h-5 w-5" />
                {unreadCount && unreadCount.count > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  >
                    {unreadCount.count > 9 ? "9+" : unreadCount.count}
                  </Badge>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:text-foreground"
                data-testid="button-messages"
                onClick={() => setLocation("/messages")}
              >
                <MessageSquare className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-foreground hover:text-foreground"
                    data-testid="button-account"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={user.profileImageUrl || undefined}
                        alt={user.firstName || "User"}
                      />
                      <AvatarFallback className="text-xs bg-muted text-muted-foreground">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">
                      {user.firstName && user.lastName
                        ? `${user.firstName} ${user.lastName}`
                        : user.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setLocation("/my-listings")}>
                    My Listings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLocation("/messages")}>
                    Messages
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setLocation("/notifications")}
                  >
                    Notifications
                  </DropdownMenuItem>
                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => setLocation("/admin")}>
                        Admin Dashboard
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => (window.location.href = "/api/logout")}
                  >
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="ghost"
                size="sm"
                className="text-foreground hover:text-foreground hidden sm:inline-flex"
                onClick={() => (window.location.href = "/api/login")}
                data-testid="button-login"
              >
                Log in
              </Button>
              <Button
                size="sm"
                className="bg-foreground text-background hover:bg-foreground/90"
                onClick={() => (window.location.href = "/api/login")}
                data-testid="button-signup"
              >
                Sign up
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
