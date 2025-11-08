import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Bell, MessageSquare, User, Menu } from "lucide-react";

export default function Header() {
  const [, setLocation] = useLocation();

  return (
    <header className="border-b sticky top-0 z-50" style={{ backgroundColor: '#f67f00' }}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-foreground hover-elevate active-elevate-2 rounded-md px-2 py-1" data-testid="link-home">
              Bikeflip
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

          <div className="flex items-center gap-2 flex-shrink-0">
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
              className="text-foreground hover:text-foreground"
              data-testid="button-search"
              onClick={() => console.log("Search clicked")}
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-foreground"
              data-testid="button-notifications"
              onClick={() => console.log("Notifications clicked")}
            >
              <Bell className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-foreground"
              data-testid="button-messages"
              onClick={() => console.log("Messages clicked")}
            >
              <MessageSquare className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-foreground"
              data-testid="button-account"
              onClick={() => console.log("Account clicked")}
            >
              <User className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground hover:text-foreground"
              data-testid="button-menu"
              onClick={() => console.log("Menu clicked")}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
