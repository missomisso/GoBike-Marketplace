import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

const slides = [
  {
    id: 1,
    tag: "Trusted marketplace",
    title: "Buy & Sell Used\nBicycles in Singapore",
    subtitle: "Thousands of quality bikes from verified sellers. Safe, easy, and community-driven.",
    cta: "Browse bikes",
    ctaLink: "/",
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=1920&h=800&fit=crop",
  },
  {
    id: 2,
    tag: "Sell in minutes",
    title: "List Your Bike,\nReach More Buyers",
    subtitle: "Create a free listing and connect with thousands of riders across Singapore.",
    cta: "Sell your bike",
    ctaLink: "/create",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1920&h=800&fit=crop",
  },
  {
    id: 3,
    tag: "Buyer protection",
    title: "Shop With\nConfidence",
    subtitle: "Every transaction is protected. Verified sellers, secure messaging, and community reviews.",
    cta: "Learn more",
    ctaLink: "/",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=800&fit=crop",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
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
      className="relative w-full h-[340px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-foreground"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      data-testid="carousel-hero"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
          </div>

          <div className="relative h-full flex items-center px-8 sm:px-12 lg:px-20">
            <div className="max-w-xl space-y-5">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent bg-accent/15 border border-accent/25 rounded-full px-3 py-1">
                {slide.tag}
              </span>
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight whitespace-pre-line"
                data-testid={`text-slide-title-${index}`}
              >
                {slide.title}
              </h1>
              <p
                className="text-base sm:text-lg text-white/80 max-w-md"
                data-testid={`text-slide-subtitle-${index}`}
              >
                {slide.subtitle}
              </p>
              <div className="flex gap-3 flex-wrap">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground font-semibold"
                  onClick={() => setLocation(slide.ctaLink)}
                  data-testid={`button-slide-cta-${index}`}
                >
                  {slide.cta}
                </Button>
                {index === 0 && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm border-white/30 text-white"
                    onClick={() => setLocation("/create")}
                    data-testid="button-slide-sell"
                  >
                    Sell your bike
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 text-white backdrop-blur-sm border border-white/20"
        onClick={goToPrevious}
        data-testid="button-carousel-prev"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 text-white backdrop-blur-sm border border-white/20"
        onClick={goToNext}
        data-testid="button-carousel-next"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 items-center">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIsAutoPlaying(false);
            }}
            className={`transition-all rounded-full ${
              index === currentSlide
                ? "w-6 h-2 bg-accent"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
            data-testid={`button-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
