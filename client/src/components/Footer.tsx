import { Link } from "wouter";
import { Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <p className="text-xl font-bold text-white mb-2">BikeSwap</p>
            <p className="text-sm text-white/60 max-w-xs">
              Singapore's community marketplace for buying and selling used bicycles.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">Categories</h3>
            <ul className="space-y-2 text-sm">
              {["MTB", "Road", "eBike", "City", "Kids"].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/browse?category=${cat.toLowerCase()}`}
                    className="text-white/60 hover:text-white transition-colors"
                    data-testid={`link-${cat.toLowerCase()}`}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">Help</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "How It Works", href: "/" },
                { label: "Buyer Protection", href: "/" },
                { label: "FAQ", href: "/" },
                { label: "Contact", href: "/" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white transition-colors"
                    data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">Company</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Our Story", href: "/" },
                { label: "Blog", href: "/" },
                { label: "Careers", href: "/" },
                { label: "Privacy Policy", href: "/" },
                { label: "Terms of Service", href: "/" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white transition-colors"
                    data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 flex-wrap">
          <p className="text-sm text-white/50">
            &copy; 2026 BikeSwap. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-facebook">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-twitter">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-instagram">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
