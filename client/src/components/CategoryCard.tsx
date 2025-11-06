import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  name: string;
  icon: LucideIcon;
  image: string;
  listingCount: number;
}

export default function CategoryCard({ name, icon: Icon, image, listingCount }: CategoryCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all"
      onClick={() => console.log("Category clicked:", name)}
      data-testid={`card-category-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center gap-2 mb-1">
            <Icon className="h-5 w-5" />
            <h3 className="font-semibold text-lg" data-testid={`text-category-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              {name}
            </h3>
          </div>
          <p className="text-sm text-white/90" data-testid={`text-listing-count-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {listingCount} listings
          </p>
        </div>
      </div>
    </Card>
  );
}
