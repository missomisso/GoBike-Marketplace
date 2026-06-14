import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";

export default function Header() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  const { data: notifications } = useQuery<{ unreadCount: number }>({
    queryKey: ["/api/notifications/unread-count"],
    enabled: isAuthenticated,
  });

  const unreadCount = notifications?.unreadCount ?? 0;

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ backgroundColor: "#f67f00" }}
    >
      <div className="flex items-center justify-between h-16 px-4 gap-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger data-testid="button-sidebar-toggle" className="text-foreground hover:text-foreground" />
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-foreground hover-elevate active-elevate-2 rounded-md px-2 py-1"
            data-testid="link-home"
          >
            BikeSwap
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-md justify-center">
          <Input
            type="search"
            placeholder="Search for bikes..."
            className="w-full"
            data-testid="input-search"
          />
        </div>

        {isLoading ? null : isAuthenticated ? (
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => setLocation("/create")}
              data-testid="button-sell"
            >
              Sell your bike
            </Button>
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:text-foreground"
                onClick={() => setLocation("/notifications")}
                data-testid="button-notifications"
              >
                <Bell className="h-5 w-5" />
              </Button>
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-bold bg-foreground text-background"
                  data-testid="badge-notification-count"
                >
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </div>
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
    </header>
  );
}
