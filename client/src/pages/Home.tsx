import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ListingCard from "@/components/ListingCard";
import TrustIndicators from "@/components/TrustIndicators";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mountain, Bike, Zap, Baby, ArrowRight } from "lucide-react";
import mountainImage from "@assets/generated_images/Mountain_bike_category_f7222905.png";
import roadImage from "@assets/generated_images/Road_bike_category_f691ed17.png";
import electricImage from "@assets/generated_images/Electric_bike_category_17e4e1d4.png";
import kidsImage from "@assets/generated_images/Kids_bike_category_d2c2642f.png";

const categories = [
  {
    name: "Mountain Bikes",
    icon: Mountain,
    image: mountainImage,
    listingCount: 142,
  },
  {
    name: "Road Bikes",
    icon: Bike,
    image: roadImage,
    listingCount: 98,
  },
  {
    name: "Electric Bikes",
    icon: Zap,
    image: electricImage,
    listingCount: 67,
  },
  {
    name: "Kids Bikes",
    icon: Baby,
    image: kidsImage,
    listingCount: 54,
  },
];

const featuredListings = [
  {
    id: "1",
    title: "Trek Marlin 7 Mountain Bike - Excellent Condition",
    price: 850,
    condition: "Excellent",
    location: "San Francisco, CA",
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&h=600&fit=crop",
    year: 2022,
    size: "Large",
    category: "Mountain",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    title: "Specialized Sirrus 3.0 Hybrid Bike",
    price: 650,
    condition: "Good",
    location: "Los Angeles, CA",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&h=600&fit=crop",
    year: 2021,
    size: "Medium",
    category: "Hybrid",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    title: "Cannondale Quick CX 2 - Like New",
    price: 725,
    condition: "Excellent",
    location: "Seattle, WA",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800&h=600&fit=crop",
    year: 2023,
    size: "Small",
    category: "Hybrid",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    title: "Giant Contend AR 3 Road Bike",
    price: 1200,
    condition: "Excellent",
    location: "Portland, OR",
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop",
    year: 2022,
    size: "Large",
    category: "Road",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "5",
    title: "Rad Power RadCity 5 Plus Electric Bike",
    price: 1599,
    condition: "Good",
    location: "Denver, CO",
    image: "https://images.unsplash.com/photo-1591768575699-c82992c9a384?w=800&h=600&fit=crop",
    year: 2022,
    size: "One Size",
    category: "Electric",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    id: "6",
    title: "Schwinn IC4 Indoor Cycling Bike",
    price: 450,
    condition: "Fair",
    location: "Austin, TX",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=600&fit=crop",
    year: 2020,
    size: "Adjustable",
    category: "Indoor",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />

        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Browse by Category</h2>
                <p className="text-muted-foreground">
                  Find the perfect bike for your riding style
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.name} {...category} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Featured Listings</h2>
                <p className="text-muted-foreground">
                  Check out these great bikes available now
                </p>
              </div>
              <Button
                variant="outline"
                data-testid="button-view-all"
                onClick={() => console.log("View all clicked")}
              >
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.map((listing) => (
                <ListingCard key={listing.id} {...listing} />
              ))}
            </div>
          </div>
        </section>

        <TrustIndicators />

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Ready to Start Selling?
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              List your bicycle in minutes and reach thousands of potential buyers in your area
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-create-listing"
                onClick={() => console.log("Create listing clicked")}
              >
                Create Your First Listing
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-learn-more"
                onClick={() => console.log("Learn more clicked")}
              >
                Learn How It Works
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
