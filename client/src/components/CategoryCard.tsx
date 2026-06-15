import { useLocation } from "wouter";

interface CategoryCardProps {
  name: string;
  image: string;
  hoverImage: string;
  slug: string;
}

export default function CategoryCard({ name, slug }: CategoryCardProps) {
  const [, setLocation] = useLocation();

  return (
    <button
      className="group flex flex-col items-center gap-2 cursor-pointer hover-elevate active-elevate-2 p-3 rounded-md"
      onClick={() => setLocation(`/browse?category=${slug}`)}
      data-testid={`card-category-${slug}`}
    >
      <div className="w-full aspect-square rounded-md overflow-hidden bg-muted relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5" />
        <div className="w-full h-full flex items-center justify-center">
          <CategoryIcon slug={slug} />
        </div>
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

function CategoryIcon({ slug }: { slug: string }) {
  const icons: Record<string, string> = {
    mtb: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=200&h=200&fit=crop",
    road: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=200&h=200&fit=crop",
    ebike: "https://images.unsplash.com/photo-1591768575699-c82992c9a384?w=200&h=200&fit=crop",
    city: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=200&h=200&fit=crop",
    kids: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=200&fit=crop",
  };
  return (
    <img
      src={icons[slug] || icons.mtb}
      alt={slug}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
    />
  );
}
