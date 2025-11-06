import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, Bell, MessageSquare, User, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold text-foreground hover-elevate active-elevate-2 rounded-md px-2 py-1" data-testid="link-home">
              Bikeflip
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/search" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-search">
                Search
              </Link>
              <Link href="/create" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-sell">
                Sell
              </Link>
              <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="link-about">
                About
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-search"
              onClick={() => console.log("Search clicked")}
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              data-testid="button-notifications"
              onClick={() => console.log("Notifications clicked")}
            >
              <Bell className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              data-testid="button-messages"
              onClick={() => console.log("Messages clicked")}
            >
              <MessageSquare className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              data-testid="button-account"
              onClick={() => console.log("Account clicked")}
            >
              <User className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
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
