import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CreateListing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <div className="text-center space-y-6">
              <h1 className="text-4xl font-bold" data-testid="text-create-title">
                Sell Your Bike
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-create-description">
                List your bicycle on Bikeflip and reach thousands of potential buyers.
              </p>
              
              <div className="pt-8 space-y-4">
                <div className="bg-muted/50 rounded-lg p-6 text-left">
                  <h2 className="text-2xl font-semibold mb-4">How it works:</h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-primary">1.</span>
                      <span>Create your listing with photos and details</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-primary">2.</span>
                      <span>Connect with interested buyers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-primary">3.</span>
                      <span>Complete the sale securely through Bikeflip</span>
                    </li>
                  </ul>
                </div>

                <Button size="lg" className="mt-6" data-testid="button-create-listing">
                  Create Listing
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
