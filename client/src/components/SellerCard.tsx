import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, MessageSquare, User as UserIcon } from "lucide-react";

interface SellerCardProps {
  name: string;
  avatar?: string;
  verified?: boolean;
  memberSince: string;
  activeListings: number;
  responseTime?: string;
}

export default function SellerCard({
  name,
  avatar,
  verified = false,
  memberSince,
  activeListings,
  responseTime,
}: SellerCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="p-6 space-y-4" data-testid="card-seller">
      <div className="flex items-start gap-4">
        <Avatar className="h-16 w-16" data-testid="avatar-seller">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg truncate" data-testid="text-seller-name">
              {name}
            </h3>
            {verified && (
              <CheckCircle className="h-5 w-5 text-primary shrink-0" data-testid="icon-verified" />
            )}
          </div>
          <p className="text-sm text-muted-foreground" data-testid="text-member-since">
            Member since {memberSince}
          </p>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Active listings</span>
          <span className="font-medium" data-testid="text-active-listings">{activeListings}</span>
        </div>
        {responseTime && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Response time</span>
            <Badge variant="secondary" className="text-xs" data-testid="badge-response-time">
              {responseTime}
            </Badge>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 pt-2">
        <Button
          size="default"
          className="w-full"
          data-testid="button-contact-seller"
          onClick={() => console.log("Contact seller clicked")}
        >
          <MessageSquare className="h-4 w-4 mr-2" />
          Contact Seller
        </Button>
        <Button
          variant="outline"
          size="default"
          className="w-full"
          data-testid="button-view-profile"
          onClick={() => console.log("View profile clicked")}
        >
          <UserIcon className="h-4 w-4 mr-2" />
          View Profile
        </Button>
      </div>
    </Card>
  );
}
