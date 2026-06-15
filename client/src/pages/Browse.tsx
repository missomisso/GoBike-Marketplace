import { useState, useMemo } from "react";
import { useSearch, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Listing } from "@shared/schema";
import ListingCard from "@/components/ListingCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlidersHorizontal, X, Search } from "lucide-react";

const CATEGORIES = [
  { label: "All bikes", slug: "" },
  { label: "MTB", slug: "mtb" },
  { label: "Road", slug: "road" },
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

  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);
  const [localSearch, setLocalSearch] = useState(search);
  const [sort, setSort] = useState("newest");

  function updateUrl(updates: Record<string, string>) {
    const next = new URLSearchParams(rawSearch);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    const qs = next.toString();
    setLocation(qs ? `/browse?${qs}` : "/browse", { replace: true });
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

  const activeFilterCount = [category, condition, minPrice, maxPrice, search, userId].filter(Boolean).length;

  function clearAll() {
    setLocalMin("");
    setLocalMax("");
    setLocalSearch("");
    setLocation("/browse", { replace: true });
  }

  function applyPriceFilter() {
    updateUrl({ minPrice: localMin, maxPrice: localMax });
  }

  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    updateUrl({ search: localSearch });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Page header */}
        <section className="border-b border-border bg-background py-6">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl font-bold" data-testid="text-browse-heading">
                  Browse bikes
                </h1>
                {!isLoading && (
                  <p className="text-sm text-muted-foreground mt-0.5" data-testid="text-results-count">
                    {transformed.length} {transformed.length === 1 ? "listing" : "listings"}
                    {activeFilterCount > 0 ? " matched" : " available"}
                  </p>
                )}
              </div>

              {/* Search bar */}
              <form
                onSubmit={applySearch}
                className="flex items-center gap-2 w-full sm:w-auto"
                data-testid="form-search"
              >
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <Input
                    className="pl-9"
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
            </div>
          </div>
        </section>

        {/* Filters bar */}
        <section className="bg-background border-b border-border sticky top-0 z-50 shadow-sm">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground flex-none" />

              {/* Category pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => updateUrl({ category: cat.slug })}
                    className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                      category === cat.slug
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-background text-foreground border-border hover:border-accent hover:text-accent"
                    }`}
                    data-testid={`filter-category-${cat.slug || "all"}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="h-5 w-px bg-border hidden sm:block" />

              {/* Condition */}
              <Select
                value={condition}
                onValueChange={(v) => updateUrl({ condition: v === "any" ? "" : v })}
              >
                <SelectTrigger
                  className="w-40 h-8 text-sm"
                  data-testid="select-condition"
                >
                  <SelectValue placeholder="Condition" />
                </SelectTrigger>
                <SelectContent>
                  {CONDITIONS.map((c) => (
                    <SelectItem key={c.value || "any"} value={c.value || "any"}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Price range */}
              <div className="flex items-center gap-1.5">
                <Input
                  type="number"
                  placeholder="Min S$"
                  value={localMin}
                  onChange={(e) => setLocalMin(e.target.value)}
                  onBlur={applyPriceFilter}
                  className="w-24 h-8 text-sm"
                  min={0}
                  data-testid="input-min-price"
                />
                <span className="text-muted-foreground text-sm">–</span>
                <Input
                  type="number"
                  placeholder="Max S$"
                  value={localMax}
                  onChange={(e) => setLocalMax(e.target.value)}
                  onBlur={applyPriceFilter}
                  className="w-24 h-8 text-sm"
                  min={0}
                  data-testid="input-max-price"
                />
              </div>

              {/* Sort */}
              <div className="ml-auto">
                <Select value={sort} onValueChange={setSort}>
                  <SelectTrigger className="w-44 h-8 text-sm" data-testid="select-sort">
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

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {category && (
                  <Badge
                    variant="secondary"
                    className="gap-1 cursor-pointer"
                    onClick={() => updateUrl({ category: "" })}
                    data-testid="chip-filter-category"
                  >
                    {CATEGORIES.find((c) => c.slug === category)?.label || category}
                    <X className="h-3 w-3" />
                  </Badge>
                )}
                {condition && (
                  <Badge
                    variant="secondary"
                    className="gap-1 cursor-pointer"
                    onClick={() => updateUrl({ condition: "" })}
                    data-testid="chip-filter-condition"
                  >
                    {condition}
                    <X className="h-3 w-3" />
                  </Badge>
                )}
                {(minPrice || maxPrice) && (
                  <Badge
                    variant="secondary"
                    className="gap-1 cursor-pointer"
                    onClick={() => {
                      setLocalMin("");
                      setLocalMax("");
                      updateUrl({ minPrice: "", maxPrice: "" });
                    }}
                    data-testid="chip-filter-price"
                  >
                    {minPrice ? `S$${Number(minPrice).toLocaleString()}` : ""}
                    {minPrice && maxPrice ? " – " : ""}
                    {maxPrice ? `S$${Number(maxPrice).toLocaleString()}` : ""}
                    <X className="h-3 w-3" />
                  </Badge>
                )}
                {search && (
                  <Badge
                    variant="secondary"
                    className="gap-1 cursor-pointer"
                    onClick={() => {
                      setLocalSearch("");
                      updateUrl({ search: "" });
                    }}
                    data-testid="chip-filter-search"
                  >
                    "{search}"
                    <X className="h-3 w-3" />
                  </Badge>
                )}
                <button
                  onClick={clearAll}
                  className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
                  data-testid="button-clear-filters"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Listings grid */}
        <section className="py-8 bg-background">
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
              <div
                className="py-24 text-center"
                data-testid="state-empty"
              >
                <p className="text-lg font-medium text-foreground mb-2">No bikes found</p>
                <p className="text-sm text-muted-foreground mb-6">
                  Try adjusting your filters or{" "}
                  <button
                    onClick={clearAll}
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
