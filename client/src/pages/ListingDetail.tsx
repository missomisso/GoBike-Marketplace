import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, MapPin, Calendar, Package, Ruler, Info, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

type ListingWithSeller = Listing & {
  sellerFirstName?: string | null;
  sellerLastName?: string | null;
  sellerAvatar?: string | null;
};

export default function ListingDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: listing, isLoading } = useQuery<ListingWithSeller>({
    queryKey: ["/api/listings", id],
  });

  const sellerName =
    listing
      ? [listing.sellerFirstName, listing.sellerLastName].filter(Boolean).join(" ") || "Seller"
      : "Seller";

  const sellerInitials = sellerName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const sellerListingsUrl = listing?.userId ? `/api/listings?userId=${listing.userId}` : null;

  const { data: sellerListings } = useQuery<any[]>({
    queryKey: [sellerListingsUrl ?? ""],
    enabled: !!sellerListingsUrl,
  });

  const otherListings = sellerListings?.filter((l) => l.id !== id).slice(0, 4) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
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
      <main className="flex-1 bg-background py-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* Main two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

            {/* Left: Photo gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/3] bg-muted rounded-md overflow-hidden">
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
                        selectedImage === idx ? "ring-2 ring-accent" : ""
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

            {/* Right: Specs + CTA */}
            <div className="space-y-5">
              <div>
                <h1 className="text-3xl font-bold mb-2" data-testid="text-listing-title">
                  {listing.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span data-testid="text-listing-location">{listing.location}</span>
                </div>
                <div className="text-4xl font-bold text-accent" data-testid="text-listing-price">
                  S${listing.price.toLocaleString()}
                </div>
              </div>

              <Separator />

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Condition</p>
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                      listing.condition.toLowerCase() === "new" || listing.condition.toLowerCase() === "almost new"
                        ? "text-green-700 dark:text-green-400"
                        : listing.condition.toLowerCase() === "good"
                        ? "text-amber-700 dark:text-amber-400"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                    data-testid="badge-condition"
                  >
                    <span className={`w-2 h-2 rounded-full flex-none ${
                      listing.condition.toLowerCase() === "new" || listing.condition.toLowerCase() === "almost new"
                        ? "bg-green-500"
                        : listing.condition.toLowerCase() === "good"
                        ? "bg-amber-400"
                        : "bg-slate-400"
                    }`} />
                    {listing.condition}
                  </span>
                </div>

                {listing.category && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Category</p>
                    <Badge variant="outline" data-testid="badge-category">{listing.category}</Badge>
                  </div>
                )}

                {listing.brand && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Brand</p>
                    <p className="font-medium" data-testid="text-brand">{listing.brand}</p>
                  </div>
                )}

                {listing.model && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Model</p>
                    <p className="font-medium" data-testid="text-model">{listing.model}</p>
                  </div>
                )}

                {listing.year && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Year</p>
                    <p className="font-medium" data-testid="text-year">{listing.year}</p>
                  </div>
                )}

                {listing.size && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Size</p>
                    <p className="font-medium" data-testid="text-size">{listing.size}</p>
                  </div>
                )}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Description</h2>
                <p className="text-foreground/80 whitespace-pre-wrap leading-relaxed" data-testid="text-description">
                  {listing.description}
                </p>
              </div>

              <Separator />

              {/* Seller card */}
              <div className="rounded-md border border-border p-4 space-y-4" data-testid="card-seller">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Seller</p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10" data-testid="avatar-seller">
                    <AvatarImage src={listing.sellerAvatar || undefined} alt={sellerName} />
                    <AvatarFallback className="text-xs bg-accent/10 text-accent font-semibold">
                      {sellerInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate" data-testid="text-seller-name">{sellerName}</p>
                    <p className="text-xs text-muted-foreground">
                      Listed {new Date(listing.createdAt).toLocaleDateString("en-SG", { year: "numeric", month: "short", day: "numeric" })}
                    </p>
                  </div>
                </div>

                <Button
                  size="default"
                  className="w-full bg-accent text-accent-foreground"
                  onClick={handleContactSeller}
                  data-testid="button-contact-seller"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact Seller
                </Button>
              </div>
            </div>
          </div>

          {/* More from this seller */}
          {otherListings.length > 0 && (
            <section className="border-t border-border pt-10" data-testid="section-more-from-seller">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                <h2 className="text-xl font-bold">More from {sellerName}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-accent gap-1"
                  onClick={() => setLocation(`/browse?userId=${listing.userId}`)}
                  data-testid="button-view-seller-listings"
                >
                  View all <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {otherListings.map((l: any) => {
                  const img = l.images?.[0] || "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop";
                  return (
                    <div
                      key={l.id}
                      className="border border-border rounded-md overflow-visible cursor-pointer hover-elevate active-elevate-2 group"
                      onClick={() => setLocation(`/listing/${l.id}`)}
                      data-testid={`card-related-${l.id}`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-t-md bg-muted relative">
                        <img
                          src={img}
                          alt={l.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {l.condition && (
                          <Badge className="absolute top-2 left-2 text-xs bg-white/90 text-foreground border-0">
                            {l.condition}
                          </Badge>
                        )}
                      </div>
                      <div className="p-3 space-y-1">
                        <p className="text-sm font-medium truncate">{l.title}</p>
                        <p className="text-sm font-bold text-accent">S${Number(l.price).toLocaleString()}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
}
