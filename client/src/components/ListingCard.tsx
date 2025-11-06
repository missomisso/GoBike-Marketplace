import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ListingCardProps {
  id: string;
  title: string;
  price: number;
  condition: string;
  location: string;
  image: string;
  year?: number;
  size?: string;
  category: string;
  createdAt: Date;
}

export default function ListingCard({
  id,
  title,
  price,
  condition,
  location,
  image,
  year,
  size,
  category,
  createdAt,
}: ListingCardProps) {
  const getConditionColor = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "excellent":
        return "bg-primary/10 text-primary border-primary/20";
      case "good":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
      case "fair":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all"
      onClick={() => console.log("Listing clicked:", id)}
      data-testid={`card-listing-${id}`}
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          data-testid={`img-listing-${id}`}
        />
        <div className="absolute top-3 right-3">
          <Badge className={`${getConditionColor(condition)} border`} data-testid={`badge-condition-${id}`}>
            {condition}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg line-clamp-2" data-testid={`text-title-${id}`}>
            {title}
          </h3>
          <p className="text-2xl font-bold text-primary mt-1" data-testid={`text-price-${id}`}>
            ${price.toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {year && <span>{year}</span>}
          {year && size && <span>•</span>}
          {size && <span>{size}</span>}
          {(year || size) && <span>•</span>}
          <span>{category}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate" data-testid={`text-location-${id}`}>{location}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground shrink-0">
            <Calendar className="h-4 w-4" />
            <span data-testid={`text-date-${id}`}>{formatDistanceToNow(createdAt, { addSuffix: true })}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
