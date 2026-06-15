import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search } from "lucide-react";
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
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 gap-4">
        <div className="flex items-center gap-3">
          <SidebarTrigger data-testid="button-sidebar-toggle" />
          <Link
            href="/"
            className="text-xl font-bold text-foreground hover-elevate active-elevate-2 rounded-md px-1"
            data-testid="link-home"
          >
            BikeSwap
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-lg justify-center">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search bikes, brands, categories..."
              className="w-full pl-9 bg-muted/60 border-transparent focus-visible:bg-background focus-visible:border-input"
              data-testid="input-search"
            />
          </div>
        </div>

        {isLoading ? null : isAuthenticated ? (
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              size="sm"
              className="hidden sm:inline-flex bg-accent text-accent-foreground"
              onClick={() => setLocation("/create")}
              data-testid="button-sell"
            >
              Sell your bike
            </Button>
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocation("/notifications")}
                data-testid="button-notifications"
              >
                <Bell className="h-5 w-5" />
              </Button>
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-bold bg-accent text-accent-foreground"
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
          </div>
        )}
      </div>
    </header>
  );
}
