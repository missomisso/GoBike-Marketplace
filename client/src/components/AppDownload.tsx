import { Card } from "@/components/ui/card";
import { Users, ShoppingBag, Star, Bike } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "12,000+",
    label: "Active Riders",
  },
  {
    icon: ShoppingBag,
    value: "8,500+",
    label: "Bikes Sold",
  },
  {
    icon: Star,
    value: "4.8",
    label: "Avg. Seller Rating",
  },
  {
    icon: Bike,
    value: "3,200+",
    label: "Live Listings",
  },
];

export default function AppDownload() {
  return (
    <section className="py-16 bg-muted/30" data-testid="section-community-stats">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3" data-testid="text-stats-title">
            Singapore's cycling community
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto" data-testid="text-stats-description">
            Thousands of riders trust BikeSwap to buy and sell bikes safely every day.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center border-0 shadow-sm space-y-3"
              data-testid={`card-stat-${index}`}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold" data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
