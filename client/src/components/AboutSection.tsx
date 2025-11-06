import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, Users, Shield } from "lucide-react";

const features = [
  {
    number: "01",
    icon: ShoppingCart,
    title: "Buy your next Bike",
    description: "Bikeflip is the marketplace for new and used bicycles of all types",
  },
  {
    number: "02",
    icon: Package,
    title: "Sell Bikes & Components",
    description: "Make other riders happy with your no longer needed parts",
  },
  {
    number: "03",
    icon: Users,
    title: "Community centered",
    description: "Riders make Bikeflip possible",
  },
  {
    number: "04",
    icon: Shield,
    title: "Buyer Protection",
    description: "Shop securely with our Buyer Protection feature",
  },
];

export default function AboutSection() {
  return (
    <section className="py-16 bg-background" data-testid="section-about">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-about-title">
            What is Bikeflip?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-about-subtitle">
            The easy way to sell and buy new or used bikes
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
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-sm text-muted-foreground">Watch full video</p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold" data-testid="text-founders-title">
              What do you think?
            </h3>
            <p className="text-muted-foreground" data-testid="text-founders-message">
              Out of our own experience we thought the bicycle community is missing a platform like Bikeflip, didn't it?
            </p>
            <Button
              variant="outline"
              onClick={() => console.log("Read our story clicked")}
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
