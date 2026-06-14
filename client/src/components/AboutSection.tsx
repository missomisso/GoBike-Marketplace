import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, Users, Shield } from "lucide-react";
import { useLocation } from "wouter";

const features = [
  {
    number: "01",
    icon: ShoppingCart,
    title: "Buy your next Bike",
    description: "BikeSwap is the marketplace for new and used bicycles of all types across Singapore",
  },
  {
    number: "02",
    icon: Package,
    title: "Sell Bikes & Components",
    description: "Make other riders happy with your no longer needed parts and bikes",
  },
  {
    number: "03",
    icon: Users,
    title: "Community centered",
    description: "Riders make BikeSwap possible — built by cyclists, for cyclists",
  },
  {
    number: "04",
    icon: Shield,
    title: "Buyer Protection",
    description: "Shop securely with our Buyer Protection and secure escrow payment system",
  },
];

export default function AboutSection() {
  const [, setLocation] = useLocation();

  return (
    <section className="py-16 bg-background" data-testid="section-about">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-about-title">
            What is BikeSwap?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-about-subtitle">
            The easy way to sell and buy new or used bikes across Singapore
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 text-center space-y-4 border-0 shadow-sm"
              data-testid={`card-feature-${index}`}
            >
              <div className="text-4xl font-bold text-primary/20" data-testid={`text-feature-number-${index}`}>
                {feature.number}
              </div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 bg-muted/30 rounded-lg p-8">
          <div className="flex-1">
            <div className="aspect-video rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=450&fit=crop"
                alt="Singapore cycling community"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold" data-testid="text-founders-title">
              Built for Singapore's cycling community
            </h3>
            <p className="text-muted-foreground" data-testid="text-founders-message">
              BikeSwap was created out of a shared love for cycling. We knew Singapore's cycling community needed a trusted, local platform — a place where riders can buy and sell with confidence.
            </p>
            <Button
              variant="outline"
              onClick={() => setLocation("/our-story")}
              data-testid="button-read-story"
            >
              Read our story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
