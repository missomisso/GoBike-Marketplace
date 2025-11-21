# BikeSwap - Bicycle Marketplace

## Overview

BikeSwap is a community-focused bicycle marketplace web application inspired by Bikeflip.com's clean, minimal European aesthetic. The platform enables users to buy and sell bicycles locally, featuring categories like mountain bikes, road bikes, electric bikes, city bikes, and kids bikes. The application emphasizes trust, safety, and community through verified sellers, secure messaging, and buyer protection features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- React 18 with TypeScript for type safety and modern component patterns
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (single-page application)
- TanStack Query (React Query) for server state management and data fetching

**UI Component System**
- shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom theme configuration
- Inter font family for clean, modern typography
- Custom design tokens following a neutral-first color palette with CSS variables
- Component examples directory for showcasing reusable UI patterns

**Design Philosophy**
- Minimal and clean aesthetic with generous white space
- Neutral color palette with bright green/teal accents for CTAs
- Transaction safety messaging prominently displayed
- Community-centered approach with seller profiles and trust indicators
- Responsive design with mobile-first considerations

### Backend Architecture

**Server Framework**
- Express.js server handling API routes and serving the React SPA
- TypeScript throughout for type consistency
- Custom middleware for request logging and JSON response capture
- Session-based architecture foundation (connect-pg-simple for future session storage)

**Development Setup**
- Hot module replacement (HMR) via Vite in development mode
- Separate build processes for client (Vite) and server (esbuild)
- Environment-aware configuration (NODE_ENV-based behavior)
- Replit-specific plugins for development experience (cartographer, dev-banner, runtime-error-modal)

**Storage Layer**
- PostgreSQL database with Drizzle ORM for production-grade persistence
- Interface-based storage abstraction (IStorage) for clean separation of concerns
- Replit Object Storage for secure file uploads with ACL policies
- Session management with PostgreSQL-backed session store (connect-pg-simple)

### Data Layer

**Database Schema (Drizzle ORM)**
- PostgreSQL as the target database (configured via Neon serverless driver)
- Primary tables:
  - **users**: ID (UUID), email, first name, last name, profile image, role (admin/user), OIDC subject
  - **listings**: ID (UUID), title, description, price, category, condition, brand, model, year, size, location, images (array), user ID (foreign key), timestamps
  - **conversations**: ID (UUID), listing ID (foreign key), buyer ID, seller ID, last message timestamp
  - **messages**: ID (UUID), conversation ID (foreign key), sender ID, content, read status, timestamp
  - **notifications**: ID (UUID), user ID (foreign key), type, title, message, link, read status, timestamp
- All tables use proper foreign key constraints and indexing for performance

**Type Safety**
- Drizzle-Zod integration for runtime schema validation
- Shared schema types between client and server via TypeScript
- Insert schemas for form validation

**Migration Strategy**
- Drizzle Kit configured for schema migrations
- Push-based deployment model (`db:push` command)
- Migrations stored in `/migrations` directory

### External Dependencies

**UI & Interaction Libraries**
- Radix UI suite (20+ primitive components): dialogs, dropdowns, popovers, tooltips, accordions, navigation menus, etc.
- Embla Carousel for horizontal scrolling carousels (bike listings, blog posts)
- React Hook Form with Hookform Resolvers for form state management
- Lucide React for consistent iconography
- date-fns for date formatting and manipulation

**Utilities & Tooling**
- class-variance-authority (CVA) for variant-based component styling
- clsx and tailwind-merge for conditional className composition
- cmdk for command palette functionality
- nanoid for unique ID generation

**Database & Backend**
- @neondatabase/serverless for PostgreSQL connections
- Drizzle ORM for type-safe database queries
- connect-pg-simple for PostgreSQL-backed session storage (ready for future implementation)

**Build & Development**
- TypeScript compiler for type checking
- PostCSS with Autoprefixer for CSS processing
- ESBuild for server bundling
- Vite plugins ecosystem for enhanced DX

### Architectural Decisions

**Monorepo Structure**
- Client code in `/client` directory
- Server code in `/server` directory  
- Shared types in `/shared` directory
- This structure enables code sharing while maintaining separation of concerns

**State Management Approach**
- React Query for server state (data fetching, caching, synchronization)
- React hooks and context for local UI state
- No global state management library chosen, favoring composition and prop drilling for simplicity

**Styling Strategy**
- Tailwind utility classes for rapid development
- CSS variables for theming flexibility (light/dark mode ready)
- Custom utilities for hover/active states (`hover-elevate`, `active-elevate-2`)
- Component-scoped styling via className composition

**Type Safety**
- End-to-end TypeScript from database schema to React components
- Shared types ensure API contracts between client and server
- Zod schemas for runtime validation at boundaries

**Asset Management**
- Replit Object Storage for user-uploaded images with ACL policies
- Public and private object directories with access control
- Server-side validation for file type and size (OWASP compliant)
- Ownership verification before allowing file references in listings
- `/attached_assets/generated_images` for AI-generated placeholder images
- Vite alias configuration for clean imports (`@/`, `@shared/`, `@assets/`)

### Authentication & Security

**Replit Auth Integration**
- OpenID Connect (OIDC) authentication supporting Google, GitHub, and email/password
- Session-based authentication with secure cookie management
- User profile data automatically synced from OIDC claims
- Role-based access control (RBAC) with admin and user roles
- Custom middleware for protecting routes and verifying user identity

**OWASP Security Compliance**
- **A01:2021 Broken Access Control**
  - isAuthenticated and isAdmin middleware for route protection
  - Ownership verification for all user-specific operations
  - Object storage ACL policies preventing unauthorized access
  - Image ownership validation when creating listings
  
- **A02:2021 Cryptographic Failures**
  - Secure session management with httpOnly, sameSite cookies
  - Session secrets stored in environment variables
  - HTTPS enforcement in production (Replit platform)
  
- **A03:2021 Injection**
  - Zod schema validation for all user inputs
  - Prepared statements via Drizzle ORM (SQL injection prevention)
  - Path traversal protection in object storage routes
  - Content-Type validation for file uploads
  
- **A04:2021 Insecure Design**
  - Server-side file type and size validation
  - ACL policy verification before file access
  - Rate limiting on authentication and API endpoints
  
- **A05:2021 Security Misconfiguration**
  - Helmet middleware for security headers
  - CORS configuration with proper origin restrictions
  - Environment-based security settings
  
- **A06:2021 Vulnerable Components**
  - Regular dependency updates via npm
  - Google Cloud Storage for secure object storage
  
- **A07:2021 Authentication Failures**
  - Secure session management with PostgreSQL store
  - Rate limiting on auth endpoints (15-minute window)
  - Session expiration and rotation
  
- **A08:2021 Data Integrity Failures**
  - File upload integrity checks
  - Database constraints and foreign keys
  - Type validation at runtime and compile-time

**File Upload Security**
- Client-side validation (type, size) for UX
- Mandatory server-side validation before signed URL generation
- File type whitelist (JPEG, PNG, WebP only)
- Maximum file size enforcement (5MB)
- Ownership tracking via ACL policies
- Object path normalization and validation
- Prevention of object reuse across users

**Session Security**
- PostgreSQL-backed session storage (connect-pg-simple)
- Session secrets in environment variables
- httpOnly cookies to prevent XSS attacks
- sameSite: 'lax' to prevent CSRF attacks
- Secure flag in production
- Session expiration after 7 days

**Development Experience**
- Fast refresh in development mode
- Runtime error overlays
- Request/response logging middleware
- Type checking separate from build process (`check` script)

## Recent Changes

**November 21, 2025 - Sidebar Navigation Implementation**
- Implemented collapsible sidebar navigation using Shadcn sidebar primitives
- Sidebar includes:
  - User account section with avatar, name, and email (displayed when authenticated)
  - Navigation menu: Home, Messages, My Listings, Admin (admin-only)
  - "Sell Your Bike" action button
  - Unread notification badge on user account section
- Updated App.tsx structure:
  - Wrapped application with SidebarProvider for consistent sidebar state
  - Responsive layout with hamburger toggle in header
  - Proper routing integration with Wouter
- Simplified Header component:
  - Removed navigation buttons (now in sidebar)
  - Added SidebarTrigger hamburger menu button
  - Maintained logo and theme toggle
- Backend authentication fixes:
  - Added getUserByEmail method to storage interface and implementation
  - Updated /api/auth/user endpoint to lookup users by email (not OIDC sub)
  - Fixed user lookup to align with database schema (email as unique identifier)
- Responsive design:
  - Desktop: Sidebar stays expanded by default
  - Mobile: Sidebar auto-collapses to save screen space
  - Smooth collapse/expand animations
- End-to-end tested with Playwright:
  - Login flow with OIDC authentication
  - Sidebar rendering with user information
  - All navigation links function correctly
  - Collapse/expand behavior works as expected

**November 13, 2025 - Messaging System, Listing Details, My Listings & Admin Dashboard**
- Implemented listing detail pages with full photo galleries and specifications
- Built messaging system with conversation list and chat interface
- Backend conversation/message routes with OWASP security compliance:
  - Participant verification before message send/read (prevents unauthorized access)
  - Batched data enrichment for conversation lists (6 bounded queries)
  - DISTINCT ON queries for efficient last-message lookup
  - Targeted single-conversation enrichment for POST flow (4 queries)
- Performance optimizations:
  - O(1) participant membership checks
  - Single-join query for conversation lookup by listing
  - Proper SQL type casting with sql.array()
- Enriched conversation DTOs include participant names, avatars, listing details, and last messages
- Contact-seller flow: ListingDetail → Messages page with auto-conversation creation
- Created My Listings page:
  - Displays user's own listings with status badges
  - Edit and delete actions with confirmation dialogs
  - Proper apiRequest usage with cache invalidation
  - Empty state with "Create First Listing" CTA
  - Successfully tested with end-to-end playwright tests
- Built admin dashboard with comprehensive site management:
  - User management with role changes (user ↔ admin)
  - Last-admin protection (cannot demote last admin)
  - Platform statistics with timeframe filtering
  - Listing management across all users
  - Data sanitization on all endpoints (no password/auth token exposure)
  - Pagination and sorting support for scalability
  - Proper authentication via isAdmin middleware
  - OWASP-compliant security implementation