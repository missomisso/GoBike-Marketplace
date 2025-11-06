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
- In-memory storage implementation (MemStorage class) for rapid prototyping
- Interface-based storage abstraction (IStorage) allowing easy swapping to database-backed implementations
- User and listing CRUD operations defined in storage interface

### Data Layer

**Database Schema (Drizzle ORM)**
- PostgreSQL as the target database (configured via Neon serverless driver)
- Two primary tables:
  - **users**: ID (UUID), username (unique), password
  - **listings**: ID (UUID), title, description, price, category, condition, brand, model, year, size, location, images (array), seller info, timestamps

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
- `/attached_assets/generated_images` for AI-generated placeholder images
- Unsplash URLs for temporary demo content
- Vite alias configuration for clean imports (`@/`, `@shared/`, `@assets/`)

**Development Experience**
- Fast refresh in development mode
- Runtime error overlays
- Request/response logging middleware
- Type checking separate from build process (`check` script)