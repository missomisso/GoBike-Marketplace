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

function conditionStyle(condition: string): { dot: string; text: string } {
  const c = condition.toLowerCase();
  if (c === "new" || c === "almost new") {
    return { dot: "bg-green-500", text: "text-green-700 dark:text-green-400" };
  }
  if (c === "good") {
    return { dot: "bg-amber-400", text: "text-amber-700 dark:text-amber-400" };
  }
  return { dot: "bg-slate-400", text: "text-slate-600 dark:text-slate-400" };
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

  const cStyle = conditionStyle(condition);

  return (
    <div
      className="group cursor-pointer rounded-md border border-border bg-card overflow-visible transition-shadow duration-200 hover:shadow-md"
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
      </div>

      <div className="p-3 space-y-1.5">
        {/* Condition + size row */}
        <div className="flex items-center gap-1.5">
          <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${cStyle.text}`} data-testid={`badge-condition-${id}`}>
            <span className={`w-1.5 h-1.5 rounded-full flex-none ${cStyle.dot}`} />
            {condition}
          </span>
          {size && (
            <>
              <span className="text-border">·</span>
              <span className="text-[11px] text-muted-foreground" data-testid={`text-meta-${id}`}>
                Size {size}
              </span>
            </>
          )}
        </div>

        <h3
          className="font-medium text-sm leading-snug line-clamp-2 text-foreground"
          data-testid={`text-title-${id}`}
        >
          {title}
        </h3>

        <p
          className="text-lg font-bold text-accent"
          data-testid={`text-price-${id}`}
        >
          S${price.toLocaleString()}
        </p>

        <div className="flex items-center gap-2 pt-1.5 border-t border-border">
          <Avatar className="h-5 w-5 flex-none" data-testid={`avatar-seller-${id}`}>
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
