# Bicycle Marketplace Design Guidelines

## Design Approach
**Reference-Based Strategy**: Drawing primary inspiration from Airbnb's marketplace trust elements, eBay's listing density, and Facebook Marketplace's approachable simplicity. This marketplace requires visual appeal to showcase bicycles while maintaining credibility and ease of use.

## Core Design Principles
1. **Visual Trust**: Professional product imagery with clean presentation builds buyer confidence
2. **Information Density**: Balance detailed specifications with scannable layouts
3. **Marketplace Clarity**: Clear distinction between buyer and seller experiences

---

## Typography System
**Primary Font**: Inter or Manrope (Google Fonts) - clean, modern sans-serif
**Secondary Font**: System font stack for performance

**Hierarchy**:
- Page Titles: 3xl to 5xl, font-semibold
- Section Headers: 2xl to 3xl, font-semibold
- Card Titles/Bike Names: lg to xl, font-medium
- Body Text: base, font-normal
- Metadata (price, location): sm to base, font-medium
- Labels/Captions: xs to sm, font-normal

---

## Layout System
**Spacing Units**: Tailwind 3, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

**Container Strategy**:
- Full-width hero: w-full
- Main content: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Listing grids: max-w-7xl
- Detail pages: max-w-6xl

---

## Page Structures

### Homepage/Browse Listings
**Hero Section** (h-[500px] lg:h-[600px]):
- Full-width background image of cyclists/scenic bike ride
- Centered search bar (max-w-4xl) with location + category filters
- Overlaid heading: "Buy & Sell Bicycles in Your Community"
- Backdrop-blur-lg buttons for primary CTAs

**Featured Listings** (py-12 lg:py-20):
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6)
- Listing cards with image, title, price, location, condition badge

**Category Browse** (py-16):
- 4-6 category cards in grid (Mountain, Road, Electric, Kids, etc.)
- Icon or image + category name + listing count

**Trust Indicators** (py-12):
- 3-column grid: Verified sellers, Secure messaging, Local meetups
- Icons with supporting text

**How It Works** (py-16):
- 3-step process with numbered badges
- "List Your Bike" → "Connect with Buyers" → "Complete Sale"

**Recent Listings Feed** (py-12):
- Infinite scroll grid of recent additions
- Filters sidebar (sticky on desktop): Price range, bike type, condition, location radius

### Individual Listing Page
**Two-Column Layout** (lg:grid-cols-3):
- Left 2/3: Image gallery with main image + thumbnail strip
- Right 1/3 (sticky): Price (text-4xl), seller info card, contact CTA, save/share buttons

**Below Gallery** (max-w-4xl):
- Bike specifications grid (2-3 columns): Brand, Model, Year, Size, Condition
- Detailed description
- Location map embed
- Safety tips card
- Seller's other listings

### Create/Post Listing Page
**Progressive Form Layout**:
- Step indicator at top
- Single-column form (max-w-2xl mx-auto)
- Image upload zone (drag-drop, multiple images)
- Grouped fields: Basic Info, Specifications, Pricing, Location
- Preview card showing live listing appearance
- SEO fields section: Title optimization tips, description guidelines

### Search Results
**Filter Sidebar + Grid**:
- Left sidebar (w-64, hidden on mobile): Collapsible filter groups
- Right content area: Grid/list view toggle
- Listing cards identical to homepage
- Pagination or infinite scroll
- Sort dropdown: Newest, Price (low-high), Distance

---

## Component Library

### Listing Card
- 4:3 aspect ratio image with overflow-hidden rounded-lg
- Condition badge (absolute top-right): "Excellent", "Good", "Fair"
- Title truncate at 2 lines
- Price (text-xl font-bold)
- Location + posted time (text-sm)
- Quick stats row: Year • Size • Type
- Hover: subtle shadow elevation

### Search Bar
- Large input with rounded-full or rounded-xl
- Integrated location autocomplete
- Category dropdown
- Search button with Heroicons magnifying glass

### Seller Card
- Avatar (circular, w-16 h-16)
- Name + verification badge
- Member since date
- Active listings count
- "Contact Seller" primary button
- "View Profile" secondary link

### Filter Panels
- Collapsible accordion sections
- Checkbox groups for multi-select
- Range sliders for price/distance
- "Apply Filters" sticky button (mobile)

### Trust Badges
- Verified seller checkmark
- Response time indicator
- Meeting preference icons (public place, can deliver, etc.)

---

## Navigation

**Header**:
- Logo left
- Search bar center (collapsed on mobile)
- "Post Listing" button (prominent)
- User menu right: Messages, Saved, Profile

**Mobile Navigation**:
- Bottom tab bar: Browse, Search, Post (+), Messages, Account
- Hamburger menu for filters/advanced options

**Footer**:
- 4-column layout: About, Categories, Help & Safety, Legal
- Newsletter signup (email input + button)
- Social links
- Trust indicators: Secure transactions, Community guidelines

---

## SEO Integration Elements
- Breadcrumb navigation on all pages
- Structured heading hierarchy (H1 → H2 → H3)
- Meta description previews in listing creation
- Alt text fields for uploaded images
- Schema.org Product markup indicators
- Canonical URL display for sellers
- Social sharing preview cards

---

## Images
**Hero Image**: Wide landscape shot of diverse cyclists or scenic bike path, professional photography, optimistic morning light. Should convey community and outdoor activity.

**Category Images**: Clean product shots or lifestyle images for each bike category (mountain biking action, road cyclist, etc.)

**Listing Images**: User-uploaded bicycle photos - accommodate 1-8 images per listing with primary + gallery thumbnails

**Trust Section**: Icon-based illustrations or simple photographs of people meeting, smartphones with messages, handshake imagery

---

## Interaction Patterns
- Filter changes update URL for shareable searches
- Image galleries: Click to expand lightbox with arrows
- Save/favorite: Heart icon toggle with animation
- Contact forms: Slide-in panel (not new page)
- Success states: Toast notifications top-right

**Animation Budget**: Minimal - subtle card hover lifts, smooth filter panel slides, gentle skeleton loaders for images