import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";

interface ListingCardProps {
  id: string;
  title: string;
  price: number;
  condition: string;
  size?: string;
  image: string;
  sellerName: string;
  sellerAvatar?: string;
}

export default function ListingCard({
  id,
  title,
  price,
  condition,
  size,
  image,
  sellerName,
  sellerAvatar,
}: ListingCardProps) {
  const [, setLocation] = useLocation();

  const sellerInitials = (sellerName || "")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?";

  return (
    <div
      className="group cursor-pointer hover-elevate active-elevate-2 rounded-md border border-border bg-card overflow-visible"
      onClick={() => setLocation(`/listing/${id}`)}
      data-testid={`card-listing-${id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-md bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-listing-${id}`}
        />
        <div className="absolute top-2 left-2">
          <Badge
            variant="secondary"
            className="text-[11px] font-medium bg-background/90 text-foreground border-0 shadow-sm"
            data-testid={`badge-condition-${id}`}
          >
            {condition}
          </Badge>
        </div>
      </div>

      <div className="p-3 space-y-1.5">
        {size && (
          <p className="text-xs text-muted-foreground" data-testid={`text-meta-${id}`}>
            Size {size}
          </p>
        )}

        <h3
          className="font-medium text-sm leading-snug line-clamp-2 text-foreground"
          data-testid={`text-title-${id}`}
        >
          {title}
        </h3>

        <p
          className="text-base font-bold text-accent"
          data-testid={`text-price-${id}`}
        >
          S${price.toLocaleString()}
        </p>

        <div className="flex items-center gap-2 pt-1 border-t border-border">
          <Avatar className="h-5 w-5" data-testid={`avatar-seller-${id}`}>
            <AvatarImage src={sellerAvatar} alt={sellerName} />
            <AvatarFallback className="text-[10px] bg-muted">{sellerInitials}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground truncate" data-testid={`text-seller-${id}`}>
            {sellerName}
          </span>
        </div>
      </div>
    </div>
  );
}
