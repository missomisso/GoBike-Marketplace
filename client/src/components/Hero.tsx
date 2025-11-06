import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/Hero_section_cycling_community_5439e952.png";

export default function Hero() {
  const [location, setLocation] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    console.log("Search clicked", { location, searchQuery });
  };

  return (
    <section className="relative h-[500px] lg:h-[600px] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative h-full flex items-center justify-center px-4">
        <div className="max-w-4xl w-full text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Buy & Sell Bicycles in Your Community
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
            Find your perfect ride or sell to local buyers. Trusted marketplace for cyclists.
          </p>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 sm:p-6 border border-white/20">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter location..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 bg-white"
                  data-testid="input-location"
                />
              </div>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for bikes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white"
                  data-testid="input-hero-search"
                />
              </div>
              <Button
                size="default"
                onClick={handleSearch}
                className="sm:w-auto"
                data-testid="button-hero-search"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
              data-testid="button-browse"
              onClick={() => console.log("Browse all clicked")}
            >
              Browse All Bikes
            </Button>
            <Button
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
              data-testid="button-sell"
              onClick={() => console.log("Sell clicked")}
            >
              Start Selling
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
