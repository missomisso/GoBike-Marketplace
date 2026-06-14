import HeroCarousel from "@/components/HeroCarousel";
import CategoryCard from "@/components/CategoryCard";
import BikeCarousel from "@/components/BikeCarousel";
import AppDownload from "@/components/AppDownload";
import AboutSection from "@/components/AboutSection";
import BlogCarousel from "@/components/BlogCarousel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import mountainImage from "@assets/generated_images/Mountain_bike_category_f7222905.png";
import roadImage from "@assets/generated_images/Road_bike_category_f691ed17.png";
import electricImage from "@assets/generated_images/Electric_bike_category_17e4e1d4.png";
import kidsImage from "@assets/generated_images/Kids_bike_category_d2c2642f.png";
import { useLocation } from "wouter";

const categories = [
  {
    name: "MTB",
    image: mountainImage,
    hoverImage: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800&h=600&fit=crop",
    slug: "mtb",
  },
  {
    name: "Road",
    image: roadImage,
    hoverImage: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=800&h=600&fit=crop",
    slug: "road",
  },
  {
    name: "eBike",
    image: electricImage,
    hoverImage: "https://images.unsplash.com/photo-1591768575699-c82992c9a384?w=800&h=600&fit=crop",
    slug: "ebike",
  },
  {
    name: "City",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&h=600&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800&h=600&fit=crop",
    slug: "city",
  },
  {
    name: "Kids",
    image: kidsImage,
    hoverImage: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
    slug: "kids",
  },
];

const featuredBikes = [
  {
    id: "1",
    title: "Specialized Tarmac SL7 Expert Rival 2023",
    price: 4500,
    condition: "Almost new",
    size: "54cm",
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop",
    sellerName: "Nils",
    sellerAvatar: undefined,
  },
  {
    id: "2",
    title: "Canyon Sender CFR 2021",
    price: 4000,
    condition: "Almost new",
    size: "M",
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&h=600&fit=crop",
    sellerName: "Fabio Zaccardi",
    sellerAvatar: undefined,
  },
  {
    id: "3",
    title: "Trek Slash 9.7 2022",
    price: 2580,
    condition: "Used",
    size: "M/L",
    image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800&h=600&fit=crop",
    sellerName: "Karolis",
    sellerAvatar: undefined,
  },
  {
    id: "4",
    title: "Propain Tyee CF High End 2021",
    price: 2950,
    condition: "Almost new",
    size: "M",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800&h=600&fit=crop",
    sellerName: "Nicki Uhl",
    sellerAvatar: undefined,
  },
  {
    id: "5",
    title: "Transition Sentinel Alloy GX 2024",
    price: 3400,
    condition: "Used",
    size: "L",
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=800&h=600&fit=crop",
    sellerName: "Simone",
    sellerAvatar: undefined,
  },
  {
    id: "6",
    title: "Yeti SB 5.5 TURQ 2018",
    price: 2150,
    condition: "Used",
    size: "L",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    sellerName: "Simone Lunardi",
    sellerAvatar: undefined,
  },
];

export default function Home() {
  const [, setLocation] = useLocation();
  
  const { data: listings, isLoading } = useQuery<Listing[]>({
    queryKey: ["/api/listings"],
  });

  const transformedListings = listings?.map((listing: any) => ({
    id: listing.id,
    title: listing.title,
    price: listing.price,
    condition: listing.condition,
    size: listing.size || undefined,
    image: listing.images?.[0] || "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop",
    sellerName: [listing.sellerFirstName, listing.sellerLastName].filter(Boolean).join(" ") || "Seller",
    sellerAvatar: listing.sellerAvatar || undefined,
  })) || [];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <HeroCarousel />

        <section className="py-12 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold mb-3" data-testid="text-main-title">
                The marketplace to buy & sell used bicycles
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-main-subtitle">
                Find all kinds of used & refurbished bicycles from private & professional sellers.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.map((category) => (
                <CategoryCard key={category.slug} {...category} />
              ))}
            </div>
          </div>
        </section>

        {isLoading ? (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">Loading listings...</p>
          </div>
        ) : transformedListings.length > 0 ? (
          <BikeCarousel title="Featured Listings" bikes={transformedListings} />
        ) : (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">No listings available yet. Be the first to list your bike!</p>
          </div>
        )}

        <section className="py-16 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-0 rounded-lg overflow-hidden shadow-sm bg-muted/40">
              <div className="flex-1 aspect-video bg-muted flex items-center justify-center overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&h=600&fit=crop"
                  alt="Sell your bike"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-8 space-y-4">
                <h2 className="text-3xl font-bold" data-testid="text-sell-title">
                  Not sure where to sell your bike?
                </h2>
                <p className="text-xl text-muted-foreground" data-testid="text-sell-subtitle">
                  List it on BikeSwap — reach thousands of buyers across Singapore in minutes.
                </p>
                <Button
                  size="lg"
                  onClick={() => setLocation("/create")}
                  data-testid="button-sell-bike"
                >
                  Sell your bike
                </Button>
              </div>
            </div>
          </div>
        </section>

        <AppDownload />
        <AboutSection />
        <BlogCarousel />
      </main>
      <Footer />
    </div>
  );
}
