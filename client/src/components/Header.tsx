import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const { isAuthenticated, isLoading } = useAuth();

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

        {!isAuthenticated && !isLoading && (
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
