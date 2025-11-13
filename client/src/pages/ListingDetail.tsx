import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, MapPin, Calendar, Package, Ruler, Info } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function ListingDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: listing, isLoading } = useQuery<Listing>({
    queryKey: ["/api/listings", id],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Listing not found</h1>
            <Button onClick={() => setLocation("/")}>Back to Home</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const images = listing.images && listing.images.length > 0
    ? listing.images
    : ["https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop"];

  const handleContactSeller = () => {
    if (!isAuthenticated) {
      window.location.href = "/api/login";
      return;
    }
    setLocation(`/messages?listing=${listing.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background py-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <img
                  src={images[selectedImage]}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                  data-testid="img-listing-main"
                />
              </div>
              
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square bg-muted rounded-md overflow-hidden hover-elevate ${
                        selectedImage === idx ? "ring-2 ring-primary" : ""
                      }`}
                      data-testid={`button-thumbnail-${idx}`}
                    >
                      <img
                        src={img}
                        alt={`${listing.title} - ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2" data-testid="text-listing-title">
                  {listing.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span data-testid="text-listing-location">{listing.location}</span>
                </div>
                <div className="text-4xl font-bold" style={{ color: "#f67f00" }} data-testid="text-listing-price">
                  SGD ${listing.price.toLocaleString()}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Condition</p>
                    <Badge variant="secondary" data-testid="badge-condition">{listing.condition}</Badge>
                  </div>
                </div>

                {listing.brand && (
                  <div className="flex items-center gap-3">
                    <Info className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Brand</p>
                      <p className="font-medium" data-testid="text-brand">{listing.brand}</p>
                    </div>
                  </div>
                )}

                {listing.model && (
                  <div className="flex items-center gap-3">
                    <Info className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Model</p>
                      <p className="font-medium" data-testid="text-model">{listing.model}</p>
                    </div>
                  </div>
                )}

                {listing.year && (
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Year</p>
                      <p className="font-medium" data-testid="text-year">{listing.year}</p>
                    </div>
                  </div>
                )}

                {listing.size && (
                  <div className="flex items-center gap-3">
                    <Ruler className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Size</p>
                      <p className="font-medium" data-testid="text-size">{listing.size}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>
                    <Badge variant="outline" data-testid="badge-category">{listing.category}</Badge>
                  </div>
                </div>
              </div>

              <Separator />

              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-3">Description</h2>
                <p className="text-muted-foreground whitespace-pre-wrap" data-testid="text-description">
                  {listing.description}
                </p>
              </Card>

              <Button
                size="lg"
                className="w-full"
                style={{ backgroundColor: "#f67f00" }}
                onClick={handleContactSeller}
                data-testid="button-contact-seller"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Contact Seller
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                Posted {new Date(listing.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
