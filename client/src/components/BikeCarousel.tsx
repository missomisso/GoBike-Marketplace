import ListingCard from "./ListingCard";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Bike {
  id: string;
  title: string;
  price: number;
  condition: string;
  size?: string;
  image: string;
  sellerName: string;
  sellerAvatar?: string;
}

interface BikeCarouselProps {
  title: string;
  bikes: Bike[];
}

export default function BikeCarousel({ title, bikes }: BikeCarouselProps) {
  const [, setLocation] = useLocation();

  return (
    <section className="py-12 bg-background" data-testid="section-bike-carousel">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <h2 className="text-2xl font-bold" data-testid="text-carousel-title">
            {title}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-accent gap-1"
            onClick={() => setLocation("/browse")}
            data-testid="button-view-all"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {bikes.slice(0, 10).map((bike) => (
            <ListingCard key={bike.id} {...bike} />
          ))}
        </div>
      </div>
    </section>
  );
}
