export default function HeroCarousel() {
  return (
    <div
      className="relative w-full h-[420px] sm:h-[520px] lg:h-[620px] overflow-hidden bg-foreground"
      data-testid="carousel-hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=1920&h=800&fit=crop)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

      <div className="relative h-full flex items-center">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-6">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent bg-accent/15 border border-accent/30 rounded-full px-3 py-1">
              Trusted marketplace
            </span>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              data-testid="text-hero-title"
            >
              Buy &amp; Sell Used<br />Bicycles in Singapore
            </h1>

            <p
              className="text-base sm:text-lg text-white/75 max-w-md"
              data-testid="text-hero-subtitle"
            >
              Thousands of quality bikes from verified sellers. Safe, easy, and community-driven.
            </p>

            <p className="text-sm text-white/50" data-testid="text-hero-stats">
              10,000+ bikes listed &nbsp;·&nbsp; Free to list &nbsp;·&nbsp; Singapore's #1 bike marketplace
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
