import { Home, MessageSquare, List, Shield, Plus, Bell } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";

export function AppSidebar() {
  const [location, setLocation] = useLocation();
  const { user, isAuthenticated, isAdmin } = useAuth();

  const { data: unreadCount } = useQuery<{ count: number }>({
    queryKey: ["/api/notifications/unread-count"],
    enabled: isAuthenticated,
  });

  const userInitials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() ||
      user.email?.[0]?.toUpperCase() ||
      "U"
    : "U";

  const menuItems = [
    {
      title: "Home",
      url: "/",
      icon: Home,
      show: true,
    },
    {
      title: "Messages",
      url: "/messages",
      icon: MessageSquare,
      show: isAuthenticated,
    },
    {
      title: "My Listings",
      url: "/my-listings",
      icon: List,
      show: isAuthenticated,
    },
    {
      title: "Admin Dashboard",
      url: "/admin",
      icon: Shield,
      show: isAdmin,
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4 border-b border-sidebar-border">
        <p className="text-lg font-bold text-sidebar-foreground tracking-tight">BikeSwap</p>
      </SidebarHeader>

      {isAuthenticated && user && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9" data-testid="avatar-sidebar-user">
              <AvatarImage src={user.profileImageUrl || undefined} alt={`${user.firstName} ${user.lastName}`} />
              <AvatarFallback className="text-xs bg-sidebar-accent text-sidebar-accent-foreground">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate" data-testid="text-sidebar-username">
                {user.firstName && user.lastName
                  ? `${user.firstName} ${user.lastName}`
                  : user.email}
              </p>
              <p className="text-xs text-sidebar-foreground/50 truncate" data-testid="text-sidebar-email">
                {user.email}
              </p>
            </div>
          </div>
        </div>
      )}

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/40 text-xs uppercase tracking-wider px-4 pt-4 pb-1">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems
                .filter((item) => item.show)
                .map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={location === item.url}
                      data-testid={`sidebar-nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <a href={item.url} onClick={(e) => { e.preventDefault(); setLocation(item.url); }}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAuthenticated && (
          <>
            <Separator />
            <SidebarGroup>
              <SidebarGroupLabel>Actions</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      data-testid="sidebar-action-sell"
                    >
                      <a href="/create" onClick={(e) => { e.preventDefault(); setLocation("/create"); }}>
                        <Plus />
                        <span>Sell Your Bike</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      data-testid="sidebar-action-notifications"
                    >
                      <a href="/notifications" onClick={(e) => { e.preventDefault(); setLocation("/notifications"); }}>
                        <Bell />
                        <span className="flex items-center justify-between flex-1">
                          Notifications
                          {unreadCount && unreadCount.count > 0 && (
                            <Badge variant="destructive" className="ml-auto">
                              {unreadCount.count}
                            </Badge>
                          )}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>

      {!isAuthenticated && (
        <SidebarFooter className="p-4">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                data-testid="sidebar-login"
              >
                <a href="/api/login">
                  <span>Sign In / Sign Up</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      )}
    </Sidebar>
  );
}
