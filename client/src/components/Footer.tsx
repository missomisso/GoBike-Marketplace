import { Link } from "wouter";
import { Bike, Facebook, Twitter, Instagram } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <footer className="border-t bg-card mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bike className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold">BikeSwap</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted marketplace for buying and selling bicycles locally. Connect with cyclists in your community.
            </p>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                data-testid="button-facebook"
                onClick={() => console.log("Facebook clicked")}
              >
                <Facebook className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                data-testid="button-twitter"
                onClick={() => console.log("Twitter clicked")}
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                data-testid="button-instagram"
                onClick={() => console.log("Instagram clicked")}
              >
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/mountain">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-mountain">
                    Mountain Bikes
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/category/road">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-road">
                    Road Bikes
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/category/electric">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-electric">
                    Electric Bikes
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/category/kids">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-kids">
                    Kids Bikes
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Help & Safety</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/how-it-works">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">
                    How It Works
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/safety-tips">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-safety">
                    Safety Tips
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/faq">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">
                    FAQ
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">
                    Contact Us
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get the latest listings and cycling tips delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-newsletter"
              />
              <Button
                onClick={handleSubscribe}
                data-testid="button-subscribe"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2024 BikeSwap. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy">
              <a className="hover:text-foreground transition-colors" data-testid="link-privacy">
                Privacy Policy
              </a>
            </Link>
            <Link href="/terms">
              <a className="hover:text-foreground transition-colors" data-testid="link-terms">
                Terms of Service
              </a>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
