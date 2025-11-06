import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, PlusCircle, MessageSquare, Heart, User, Menu, Bike } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1" data-testid="link-home">
              <Bike className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold hidden sm:inline">BikeSwap</span>
            </a>
          </Link>

          <div className="hidden md:flex flex-1 max-w-xl mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search bicycles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <Button
              variant="default"
              size="default"
              className="hidden sm:flex"
              data-testid="button-post-listing"
              onClick={() => console.log("Post listing clicked")}
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Post Listing
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden"
              data-testid="button-post-listing-mobile"
              onClick={() => console.log("Post listing clicked")}
            >
              <PlusCircle className="h-5 w-5" />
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
              data-testid="button-saved"
              onClick={() => console.log("Saved clicked")}
            >
              <Heart className="h-5 w-5" />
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
          </nav>
        </div>

        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search bicycles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-mobile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
