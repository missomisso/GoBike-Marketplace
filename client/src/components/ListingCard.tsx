import { Card } from "@/components/ui/card";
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
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all border-0 shadow-sm"
      onClick={() => setLocation(`/listing/${id}`)}
      data-testid={`card-listing-${id}`}
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-muted rounded-md">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          data-testid={`img-listing-${id}`}
        />
      </div>

      <div className="p-4 space-y-2">
        <div className="text-xs text-muted-foreground" data-testid={`text-meta-${id}`}>
          {size && <span>Size {size}</span>}
          {size && condition && <span> | </span>}
          {condition && <span>{condition}</span>}
        </div>

        <h3 className="font-medium text-base line-clamp-2" data-testid={`text-title-${id}`}>
          {title}
        </h3>

        <p className="text-xl font-bold" data-testid={`text-price-${id}`}>
          S${price.toLocaleString()}
        </p>

        <div className="flex items-center gap-2 pt-2">
          <Avatar className="h-6 w-6" data-testid={`avatar-seller-${id}`}>
            <AvatarImage src={sellerAvatar} alt={sellerName} />
            <AvatarFallback className="text-xs">{sellerInitials}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground truncate" data-testid={`text-seller-${id}`}>
            {sellerName}
          </span>
        </div>
      </div>
    </Card>
  );
}
