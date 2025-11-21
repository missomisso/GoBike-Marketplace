import { Card } from "@/components/ui/card";
import { useState } from "react";

interface CategoryCardProps {
  name: string;
  image: string;
  hoverImage: string;
  slug: string;
}

export default function CategoryCard({ name, image, hoverImage, slug }: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="relative overflow-hidden cursor-pointer border-0 shadow-sm hover-elevate active-elevate-2 transition-all"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => console.log("Category clicked:", slug)}
      data-testid={`card-category-${slug}`}
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-muted rounded-md">
        <img
          src={isHovered ? hoverImage : image}
          alt={name}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-white text-xl font-bold" data-testid={`text-category-${slug}`}>
            {name}
          </h3>
        </div>
      </div>
    </Card>
  );
}
