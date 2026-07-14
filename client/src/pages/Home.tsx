import HeroCarousel from "@/components/HeroCarousel";
import BikeCarousel from "@/components/BikeCarousel";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import { useLocation } from "wouter";
import { BikeIcon } from "@/components/BikeIcon";

const categories = [
  { name: "MTB", slug: "mtb", icon: "mountain-bike" },
  { name: "Road", slug: "road", icon: "road-bike" },
  { name: "Gravel", slug: "gravel", icon: "gravel-bike" },
  { name: "Foldie", slug: "foldie", icon: "foldie" },
  { name: "eBike", slug: "ebike", icon: "e-bike" },
  { name: "City", slug: "city", icon: "city-commuter" },
  { name: "Kids", slug: "kids", icon: "kids-bike" },
];

export default function Home() {
  const [, setLocation] = useLocation();

  const { data: listings, isLoading } = useQuery<Listing[]>({
    queryKey: ["/api/listings"],
  });

  const transformedListings =
    listings?.map((listing: any) => ({
      id: listing.id,
      title: listing.title,
      price: listing.price,
      condition: listing.condition,
      size: listing.size || undefined,
      image:
        listing.images?.[0] ||
        "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop",
      sellerName:
        [listing.sellerFirstName, listing.sellerLastName]
          .filter(Boolean)
          .join(" ") || "Seller",
      sellerAvatar: listing.sellerAvatar || undefined,
    })) || [];

  return (
    <div className="min-h-screen flex flex-col">
      <HeroCarousel />

      {/* Category pills */}
      <section className="py-5 border-b border-border bg-background">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex items-center gap-2 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            <Badge
              variant="outline"
              className="cursor-pointer flex-none px-4 py-2 text-sm font-medium rounded-full border-2 border-foreground text-foreground bg-foreground/5"
              onClick={() => setLocation("/browse")}
              data-testid="badge-category-all"
            >
              All bikes
            </Badge>
            {categories.map((cat) => (
              <Badge
                key={cat.slug}
                variant="outline"
                className="cursor-pointer flex-none flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border border-border text-foreground hover-elevate"
                onClick={() => setLocation(`/browse?category=${cat.slug}`)}
                data-testid={`badge-category-pill-${cat.slug}`}
              >
                <BikeIcon name={cat.icon} className="w-4 h-4" />
                {cat.name}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Listings */}
      {isLoading ? (
        <section className="py-10 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-md border border-border bg-card animate-pulse"
                >
                  <div className="aspect-[4/3] bg-muted rounded-t-md" />
                  <div className="p-3 space-y-2">
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : transformedListings.length > 0 ? (
        <BikeCarousel title="Latest Listings" bikes={transformedListings} />
      ) : (
        <div className="py-24 text-center">
          <p className="text-muted-foreground">
            No listings yet. Be the first to list your bike!
          </p>
        </div>
      )}

      <Footer />
    </div>
  );
}
