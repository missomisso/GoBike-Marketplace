import { Card } from "@/components/ui/card";
import { ShieldCheck, MessageCircle, MapPin } from "lucide-react";

const indicators = [
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    description: "Connect with trusted community members who have been verified",
  },
  {
    icon: MessageCircle,
    title: "Secure Messaging",
    description: "Communicate safely through our built-in messaging system",
  },
  {
    icon: MapPin,
    title: "Local Meetups",
    description: "Meet sellers in safe, public locations in your area",
  },
];

export default function TrustIndicators() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Why Choose BikeSwap?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of cyclists buying and selling with confidence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {indicators.map((indicator, index) => (
            <Card
              key={index}
              className="p-6 text-center space-y-4"
              data-testid={`card-trust-${index}`}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                <indicator.icon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2" data-testid={`text-trust-title-${index}`}>
                  {indicator.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-trust-description-${index}`}>
                  {indicator.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
