import { useLocation } from "wouter";
import { BikeIcon } from "@/components/BikeIcon";

interface CategoryCardProps {
  name: string;
  image: string;
  hoverImage: string;
  slug: string;
}

const slugToIcon: Record<string, string> = {
  mtb: "mountain-bike",
  road: "road-bike",
  gravel: "gravel-bike",
  foldie: "foldie",
  ebike: "e-bike",
  city: "city-commuter",
  kids: "kids-bike",
};

export default function CategoryCard({ name, slug }: CategoryCardProps) {
  const [, setLocation] = useLocation();

  return (
    <button
      className="group flex flex-col items-center gap-2 cursor-pointer hover-elevate active-elevate-2 p-3 rounded-md"
      onClick={() => setLocation(`/browse?category=${slug}`)}
      data-testid={`card-category-${slug}`}
    >
      <div className="w-full aspect-square rounded-md overflow-hidden bg-muted relative flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5" />
        <BikeIcon
          name={slugToIcon[slug] ?? "browse-bikes"}
          className="w-12 h-12 relative z-10"
        />
      </div>
      <span
        className="text-sm font-medium text-foreground group-hover:text-accent transition-colors"
        data-testid={`text-category-${slug}`}
      >
        {name}
      </span>
    </button>
  );
}
