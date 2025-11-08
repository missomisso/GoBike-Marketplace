# BikeSwap - Bicycle Marketplace Design Guidelines

## Design Approach
**Primary Inspiration**: GoBike Singapore (gobike.sg) - Vibrant, energetic color palette with warm oranges and yellows
**Secondary Inspiration**: Bikeflip.com - Clean, minimal layout and community-focused features

## Core Design Principles
1. **Warm & Energetic**: Vibrant orange and yellow palette creates an adventurous, outdoor-focused feel
2. **Transaction Safety Focus**: Prominent Buyer Protection messaging and trust indicators
3. **Community-Centered**: Seller profiles, stories, and social proof integrated throughout
4. **Bright & Inviting**: Cream backgrounds and sunny accents make the marketplace welcoming and approachable

---

## Typography System
**Primary Font**: Inter (clean, modern sans-serif)

**Hierarchy**:
- Page Title/Hero: 2xl to 4xl, font-bold
- Section Headers: xl to 2xl, font-semibold
- Card Titles/Bike Names: base to lg, font-medium
- Body Text: sm to base, font-normal
- Price: lg to xl, font-bold
- Meta Info: xs to sm, font-normal text-muted-foreground

---

## Color Palette
**Warm & Energetic Approach**: Inspired by GoBike Singapore's vibrant, outdoor-focused aesthetic

### Dual Palette Strategy

**Brand Colors (Non-Interactive/Marketing):**
- **Hero Orange**: #f67f00 (GoBike's signature vibrant orange) - use for hero images, illustrations, non-interactive graphics
- **Background**: Warm cream/pale yellow (#fffdd4) - inviting and bright
- **Card/Surface**: Light beige (#faf3eb) - subtle depth and warmth
- **Accent Yellow**: #f7db01 (bright yellow) - use for highlights, icons, decorative elements

**Accessible UI Colors (Interactive Elements):**
- **Primary Buttons/CTAs**: Darker orange (HSL 31 100% 30%) with white text - meets WCAG AA contrast standards
- **Secondary Buttons**: Bright yellow background with dark text - optimal readability
- **Text on Cream**: Dark warm gray (#483820) for comfortable reading

### Accessibility Notes
- Interactive elements (buttons, links, form controls) use the darker orange variant to ensure 4.5:1 contrast ratio
- Non-interactive brand elements can use the brighter #f67f00 orange for maximum visual impact
- This dual approach maintains GoBike's energetic brand identity while ensuring usability for all users

**Overall Feel**: Bright, energetic, adventurous - perfect for outdoor cycling marketplace

---

## Layout System
**Spacing**: Generous padding and margins, breathing room

**Container Strategy**:
- Max width: 1280px-1400px for main content
- Full-width sections with inner containers
- Horizontal scrolling for carousels (not grids)

---

## Page Structure (Homepage)

### 1. Header (Minimal)
- Logo left
- Simple navigation (Search, Sell, etc.)
- Icons for user actions (notifications, messages, profile)
- No prominent search bar in header
- Clean, flat design

### 2. Hero Carousel
- Full-width rotating banners
- Promotional content: Buyer Protection, Campaigns, Featured sellers
- Large imagery with text overlays
- Navigation dots and arrows
- Auto-rotate functionality

### 3. Main Heading & Subheading
- Centered or left-aligned
- "The marketplace to buy & sell used bicycles"
- Simple supporting text

### 4. Category Cards (Horizontal Layout)
- 5 categories: MTB, Road, eBike, City, Kids
- Image backgrounds with hover effects
- Category name overlaid on image
- Clean, minimal styling
- Side-by-side horizontal layout

### 5. Bike Listings Carousel
- "Your next Bike" heading
- Horizontal scrolling carousel (NOT grid)
- Show 4-5 bikes at a time on desktop
- Arrow navigation
- Listing cards with:
  - Bike image
  - Size | Condition
  - Bike name/model
  - Price (large, bold)
  - Seller name with small avatar

### 6. Sell Your Bike CTA
- Full-width banner or section
- Image + text
- "Don't you know where to sell your bike? Easy, on Bikeflip."
- CTA button

### 7. App Download Section
- "Get the Bikeflip app" heading
- App store badges
- Mobile app screenshots or device mockups
- Prominent placement (top third of page)

### 8. What is Bikeflip Section
- Grid layout with numbered steps
- 4 key points:
  1. Buy your next Bike
  2. Sell Bikes & Components
  3. Community centered
  4. Buyer Protection
- Video or image on one side
- Text descriptions

### 9. Founder Story Section
- Image of founders
- Personal message/quote
- "Read our story" link
- Builds trust and community feel

### 10. Stories/Blog Carousel
- Recent blog posts
- Horizontal scrolling
- Post image, date, category, title
- Arrow navigation

### 11. Footer (Simple)
- Clean, organized columns
- Links to categories, help, legal
- Social media icons
- Minimal branding

---

## Component Styles

### Listing Card
- White background
- Subtle shadow (minimal)
- No heavy borders
- Image: 3:4 or similar ratio
- Size & Condition: small text above title
- Title: Medium weight, 1-2 lines
- Price: Large, bold, prominent
- Seller: Small text with tiny avatar, bottom of card
- Hover: Subtle lift/shadow increase

### Category Card
- Image background
- Text overlay (white text on dark gradient overlay)
- Hover effect: Image swap or overlay change
- Clean, minimal borders or none
- Category name centered or bottom-left

### Carousel
- Horizontal scroll with overflow hidden
- Arrow buttons: Simple, minimal
- Dots or no pagination indicators
- Smooth scrolling animation
- Gap between items

### CTA Buttons
- Primary: Accessible dark orange (HSL 31 100% 30%), white text - meets WCAG AA standards
- Secondary: Bright yellow background (#f7db01), dark warm text for optimal readability
- Alternative: Light secondary buttons with minimal color, clear borders
- Minimal rounding (rounded-md)
- Good padding for touch targets
- Clear hover states with subtle elevation effects

---

## Key Features to Emphasize

1. **Buyer Protection**: Dedicated banners and sections
2. **Seller Visibility**: Names and avatars on listings
3. **Community**: Stories, founder message, user testimonials
4. **Trust**: Trustpilot ratings, verified sellers
5. **Mobile Apps**: Prominent app download section

---

## Trust & Safety Indicators
- Trustpilot widget/badge
- "Buyer Protection" badges
- "Shipping Insurance" messaging
- Verified seller badges
- Transaction count displays

---

## Images
**Style**: Professional product photography, lifestyle images of cycling

**Hero Carousel**: Campaign images, promotional graphics, feature highlights
**Categories**: Clean bike photos with consistent backgrounds
**Listings**: User-uploaded bike photos (professional looking)
**About Section**: Founder photos, team shots, community images

---

## Interaction Patterns
- Carousel auto-rotation with pause on hover
- Smooth horizontal scrolling
- Subtle hover effects (slight scale, shadow change)
- Minimal animations - keep it professional
- Fast, responsive feel

---

## Mobile Considerations
- Carousels become swipeable
- Simplified navigation (hamburger menu)
- Stacked layouts
- Maintained generous spacing
- Touch-friendly button sizes
