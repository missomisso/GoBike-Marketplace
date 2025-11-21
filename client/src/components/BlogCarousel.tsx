import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Bosch vs. Shimano Motor on Used E-MTBs: A Guide to the Best Choice",
    date: "29/09/2025",
    category: "Tutorials",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
  },
  {
    id: "2",
    title: "A Practical Guide to Choosing Your Gravel Bike Size",
    date: "16/09/2025",
    category: "Tutorials",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=300&fit=crop",
  },
  {
    id: "3",
    title: "The Complete Checklist: What to Check Before Buying a Used Bike",
    date: "11/09/2025",
    category: "Tutorials",
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400&h=300&fit=crop",
  },
  {
    id: "4",
    title: "Best Used Mountain Bikes Under €1000: The Complete Guide",
    date: "04/09/2025",
    category: "Tutorials",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=400&h=300&fit=crop",
  },
];

export default function BlogCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 380;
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
    <section className="py-16 bg-muted/30" data-testid="section-blog">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold" data-testid="text-blog-title">
            Stories
          </h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              data-testid="button-blog-scroll-left"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              data-testid="button-blog-scroll-right"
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
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="flex-none w-[320px] overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-all border-0 shadow-sm"
              onClick={() => console.log("Blog post clicked:", post.id)}
              data-testid={`card-blog-${post.id}`}
            >
              <div className="aspect-video relative overflow-hidden bg-muted rounded-md">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span data-testid={`text-blog-date-${post.id}`}>{post.date}</span>
                  <Badge variant="secondary" className="text-xs" data-testid={`badge-blog-category-${post.id}`}>
                    {post.category}
                  </Badge>
                </div>
                <h3 className="font-semibold line-clamp-2" data-testid={`text-blog-title-${post.id}`}>
                  {post.title}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
