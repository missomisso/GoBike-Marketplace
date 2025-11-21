import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    id: 1,
    title: "Buyer Protection",
    subtitle: "Shop securely with our escrow payment system",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=600&fit=crop",
    cta: "Learn More",
  },
  {
    id: 2,
    title: "Buy Used Bikes",
    subtitle: "Find quality bicycles from trusted sellers",
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=1920&h=600&fit=crop",
    cta: "Browse Bikes",
  },
  {
    id: 3,
    title: "Sell Your Bike",
    subtitle: "List your bicycle in minutes and reach thousands of buyers",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1920&h=600&fit=crop",
    cta: "Start Selling",
  },
  {
    id: 4,
    title: "Refurbished Bikes",
    subtitle: "Professionally restored bicycles with warranty",
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=1920&h=600&fit=crop",
    cta: "Shop Refurbished",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  return (
    <div 
      className="relative w-full h-[200px] sm:h-[250px] lg:h-[300px] overflow-hidden bg-muted rounded-md"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      data-testid="carousel-hero"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
          
          <div className="relative h-full flex items-center justify-center px-4">
            <div className="text-center text-white space-y-4 max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold" data-testid={`text-slide-title-${index}`}>
                {slide.title}
              </h2>
              <p className="text-lg sm:text-xl text-white/90" data-testid={`text-slide-subtitle-${index}`}>
                {slide.subtitle}
              </p>
              <Button
                size="lg"
                onClick={() => console.log(`CTA clicked: ${slide.cta}`)}
                data-testid={`button-slide-cta-${index}`}
              >
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>
      ))}

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
        onClick={goToPrevious}
        data-testid="button-carousel-prev"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
        onClick={goToNext}
        data-testid="button-carousel-next"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIsAutoPlaying(false);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-6" : "bg-white/50"
            }`}
            data-testid={`button-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
