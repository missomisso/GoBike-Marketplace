import HeroCarousel from "@/components/HeroCarousel";
import CategoryCard from "@/components/CategoryCard";
import BikeCarousel from "@/components/BikeCarousel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import { useLocation } from "wouter";
import { ShieldCheck, Zap, Users } from "lucide-react";

const categories = [
  { name: "MTB", image: "", hoverImage: "", slug: "mtb" },
  { name: "Road", image: "", hoverImage: "", slug: "road" },
  { name: "eBike", image: "", hoverImage: "", slug: "ebike" },
  { name: "City", image: "", hoverImage: "", slug: "city" },
  { name: "Kids", image: "", hoverImage: "", slug: "kids" },
];

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Buyer Protection",
    desc: "Every purchase is covered by our community trust system.",
  },
  {
    icon: Zap,
    title: "List in Minutes",
    desc: "Create your listing in under 5 minutes with photos.",
  },
  {
    icon: Users,
    title: "Verified Sellers",
    desc: "All sellers are community-verified with ratings and reviews.",
  },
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
      <main className="flex-1">
        <HeroCarousel />

        {/* Category Pills */}
        <section className="py-8 border-b border-border bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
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
                  className="cursor-pointer flex-none px-4 py-2 text-sm font-medium rounded-full border border-border text-foreground hover-elevate"
                  onClick={() => setLocation(`/browse?category=${cat.slug}`)}
                  data-testid={`badge-category-pill-${cat.slug}`}
                >
                  {cat.name}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Category Cards */}
        <section className="py-10 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
              <h2 className="text-2xl font-bold" data-testid="text-main-title">
                Shop by Category
              </h2>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {categories.map((category) => (
                <CategoryCard key={category.slug} {...category} />
              ))}
            </div>
          </div>
        </section>

        {/* Listings Grid */}
        {isLoading ? (
          <section className="py-12 bg-background">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="rounded-md border border-border bg-card animate-pulse">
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
          <div className="py-16 text-center">
            <p className="text-muted-foreground">No listings yet. Be the first to list your bike!</p>
          </div>
        )}

        {/* Sell CTA Banner */}
        <section className="py-16 bg-foreground">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1 min-w-0 space-y-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                  For sellers
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-white leading-tight"
                  data-testid="text-sell-title"
                >
                  Ready to sell your bike?
                </h2>
                <p
                  className="text-lg text-white/70"
                  data-testid="text-sell-subtitle"
                >
                  List it on BikeSwap — reach thousands of buyers across Singapore in minutes. Free to list.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Button
                    size="lg"
                    className="bg-accent text-accent-foreground font-semibold"
                    onClick={() => setLocation("/create")}
                    data-testid="button-sell-bike"
                  >
                    Sell your bike
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white"
                    onClick={() => setLocation("/")}
                    data-testid="button-learn-more"
                  >
                    How it works
                  </Button>
                </div>
              </div>
              <div className="flex-1 min-w-0 hidden md:block rounded-md overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&h=500&fit=crop"
                  alt="Sell your bike"
                  className="w-full h-64 object-cover rounded-md opacity-80"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trust Features */}
        <section className="py-14 bg-muted/40 border-y border-border">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {trustFeatures.map((feature) => (
                <div key={feature.title} className="flex gap-4 items-start">
                  <div className="flex-none w-11 h-11 rounded-md bg-accent/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Stats */}
        <section className="py-12 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-6">
              BikeSwap community
            </p>
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              <div>
                <p className="text-3xl font-bold text-foreground">10k+</p>
                <p className="text-sm text-muted-foreground mt-1">Bikes sold</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">5k+</p>
                <p className="text-sm text-muted-foreground mt-1">Active sellers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">4.8</p>
                <p className="text-sm text-muted-foreground mt-1">Avg. rating</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
