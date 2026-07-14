import { useState, useMemo } from "react";
import { useSearch, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import ListingCard from "@/components/ListingCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlidersHorizontal, Search } from "lucide-react";

const CATEGORIES = [
  { label: "All", slug: "" },
  { label: "MTB", slug: "mtb" },
  { label: "Road", slug: "road" },
  { label: "Gravel", slug: "gravel" },
  { label: "Foldie", slug: "foldie" },
  { label: "eBike", slug: "ebike" },
  { label: "City", slug: "city" },
  { label: "Kids", slug: "kids" },
];

const CONDITIONS = [
  { label: "Any condition", value: "" },
  { label: "New", value: "new" },
  { label: "Almost new", value: "almost new" },
  { label: "Good", value: "good" },
  { label: "Fair", value: "fair" },
  { label: "Excellent", value: "excellent" },
];

const SORT_OPTIONS = [
  { label: "Newest first", value: "newest" },
  { label: "Price: low to high", value: "price_asc" },
  { label: "Price: high to low", value: "price_desc" },
];

function buildApiUrl(params: {
  category: string;
  condition: string;
  minPrice: string;
  maxPrice: string;
  search: string;
  userId: string;
}) {
  const p = new URLSearchParams();
  if (params.category) p.set("category", params.category);
  if (params.condition) p.set("condition", params.condition);
  if (params.minPrice) p.set("minPrice", params.minPrice);
  if (params.maxPrice) p.set("maxPrice", params.maxPrice);
  if (params.search) p.set("search", params.search);
  if (params.userId) p.set("userId", params.userId);
  const qs = p.toString();
  return qs ? `/api/listings?${qs}` : "/api/listings";
}

export default function Browse() {
  const rawSearch = useSearch();
  const [, setLocation] = useLocation();

  const urlParams = useMemo(() => new URLSearchParams(rawSearch), [rawSearch]);
  const category = urlParams.get("category") || "";
  const condition = urlParams.get("condition") || "";
  const minPrice = urlParams.get("minPrice") || "";
  const maxPrice = urlParams.get("maxPrice") || "";
  const search = urlParams.get("search") || "";
  const userId = urlParams.get("userId") || "";

  const [localSearch, setLocalSearch] = useState(search);
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);
  const [localCondition, setLocalCondition] = useState(condition);
  const [sort, setSort] = useState("newest");
  const [sheetOpen, setSheetOpen] = useState(false);

  function updateUrl(updates: Record<string, string>) {
    const next = new URLSearchParams(rawSearch);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    const qs = next.toString();
    setLocation(qs ? `/browse?${qs}` : "/browse", { replace: true });
  }

  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    updateUrl({ search: localSearch });
  }

  function applyFilters() {
    updateUrl({
      condition: localCondition,
      minPrice: localMin,
      maxPrice: localMax,
    });
    setSheetOpen(false);
  }

  function clearFilters() {
    setLocalCondition("");
    setLocalMin("");
    setLocalMax("");
    updateUrl({ condition: "", minPrice: "", maxPrice: "" });
    setSheetOpen(false);
  }

  const apiUrl = buildApiUrl({ category, condition, minPrice, maxPrice, search, userId });

  const { data: listings, isLoading } = useQuery<any[]>({
    queryKey: [apiUrl],
  });

  const sorted = useMemo(() => {
    if (!listings) return [];
    const copy = [...listings];
    if (sort === "price_asc") copy.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sort === "price_desc") copy.sort((a, b) => Number(b.price) - Number(a.price));
    return copy;
  }, [listings, sort]);

  const transformed = sorted.map((l: any) => ({
    id: l.id,
    title: l.title,
    price: l.price,
    condition: l.condition,
    size: l.size || undefined,
    image:
      l.images?.[0] ||
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&h=600&fit=crop",
    sellerName:
      [l.sellerFirstName, l.sellerLastName].filter(Boolean).join(" ") || "Seller",
    sellerAvatar: l.sellerAvatar || undefined,
  }));

  const hasActiveFilters = !!(condition || minPrice || maxPrice);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Filter bar */}
        <section className="bg-background border-b border-border sticky top-16 z-40">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-3 flex-wrap">

              {/* Category pills */}
              <div className="flex items-center gap-1.5 flex-wrap flex-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => updateUrl({ category: cat.slug })}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      category === cat.slug
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-background text-foreground border-border hover:border-foreground"
                    }`}
                    data-testid={`filter-category-${cat.slug || "all"}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Search */}
                <form onSubmit={applySearch} className="hidden sm:flex items-center gap-2" data-testid="form-search">
                  <div className="relative w-52">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      className="pl-9 h-9"
                      placeholder="Search brand, model…"
                      value={localSearch}
                      onChange={(e) => setLocalSearch(e.target.value)}
                      data-testid="input-search"
                    />
                  </div>
                  <Button type="submit" size="default" data-testid="button-search-submit">
                    Search
                  </Button>
                </form>

                {/* Filters sheet */}
                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      size="default"
                      className={hasActiveFilters ? "border-accent text-accent" : ""}
                      data-testid="button-filters"
                    >
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                      {hasActiveFilters && (
                        <Badge className="ml-2 h-5 px-1.5 text-xs bg-accent text-accent-foreground">
                          {[condition, minPrice, maxPrice].filter(Boolean).length}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>

                    <div className="mt-6 space-y-6">
                      {/* Condition */}
                      <div className="space-y-2">
                        <Label>Condition</Label>
                        <Select
                          value={localCondition || "any"}
                          onValueChange={(v) => setLocalCondition(v === "any" ? "" : v)}
                        >
                          <SelectTrigger data-testid="select-condition">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CONDITIONS.map((c) => (
                              <SelectItem key={c.value || "any"} value={c.value || "any"}>
                                {c.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Price range */}
                      <div className="space-y-2">
                        <Label>Price range (S$)</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            placeholder="Min"
                            value={localMin}
                            onChange={(e) => setLocalMin(e.target.value)}
                            min={0}
                            data-testid="input-min-price"
                          />
                          <span className="text-muted-foreground">–</span>
                          <Input
                            type="number"
                            placeholder="Max"
                            value={localMax}
                            onChange={(e) => setLocalMax(e.target.value)}
                            min={0}
                            data-testid="input-max-price"
                          />
                        </div>
                      </div>

                      {/* Sort */}
                      <div className="space-y-2">
                        <Label>Sort by</Label>
                        <Select value={sort} onValueChange={setSort}>
                          <SelectTrigger data-testid="select-sort">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {SORT_OPTIONS.map((s) => (
                              <SelectItem key={s.value} value={s.value}>
                                {s.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="mt-8 flex gap-2">
                      <Button
                        className="flex-1 bg-accent text-accent-foreground"
                        onClick={applyFilters}
                        data-testid="button-apply-filters"
                      >
                        Apply
                      </Button>
                      <Button
                        variant="outline"
                        onClick={clearFilters}
                        data-testid="button-clear-filters"
                      >
                        Clear
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Mobile search */}
            <form onSubmit={applySearch} className="flex sm:hidden items-center gap-2 mt-2" data-testid="form-search-mobile">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  className="pl-9"
                  placeholder="Search brand, model…"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  data-testid="input-search-mobile"
                />
              </div>
              <Button type="submit" size="default" data-testid="button-search-submit-mobile">
                Search
              </Button>
            </form>
          </div>
        </section>

        {/* Results header */}
        <section className="bg-background py-4">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap gap-2">
            <div>
              <h1 className="text-lg font-semibold" data-testid="text-browse-heading">
                {category
                  ? CATEGORIES.find((c) => c.slug === category)?.label + " bikes"
                  : userId
                  ? "Seller's listings"
                  : "All bikes"}
              </h1>
              {!isLoading && (
                <p className="text-sm text-muted-foreground" data-testid="text-results-count">
                  {transformed.length} {transformed.length === 1 ? "listing" : "listings"}
                </p>
              )}
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
                data-testid="button-clear-all"
              >
                Clear filters
              </button>
            )}
          </div>
        </section>

        {/* Listings grid */}
        <section className="pb-12 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="rounded-md border border-border bg-card animate-pulse">
                    <div className="aspect-[4/3] bg-muted rounded-t-md" />
                    <div className="p-3 space-y-2">
                      <div className="h-3 bg-muted rounded w-1/2" />
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-4 bg-muted rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : transformed.length > 0 ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
                data-testid="grid-listings"
              >
                {transformed.map((bike) => (
                  <ListingCard key={bike.id} {...bike} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center" data-testid="state-empty">
                <p className="text-lg font-medium text-foreground mb-2">No bikes found</p>
                <p className="text-sm text-muted-foreground mb-6">
                  Try adjusting your filters or{" "}
                  <button
                    onClick={clearFilters}
                    className="text-accent underline underline-offset-2"
                  >
                    clear all filters
                  </button>
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
