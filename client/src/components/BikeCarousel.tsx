import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ListingCard from "./ListingCard";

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
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      const newScrollPosition =
        scrollContainerRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12 bg-background" data-testid="section-bike-carousel">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold" data-testid="text-carousel-title">
            {title}
          </h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              data-testid="button-scroll-left"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              data-testid="button-scroll-right"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {bikes.map((bike) => (
            <div key={bike.id} className="flex-none w-[280px] sm:w-[320px]">
              <ListingCard {...bike} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
