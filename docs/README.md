# Kathavachak OS — Workspace & Architecture Documentation

This repository houses the internal operations platform (OS) for **Kathavachak**, a founder storytelling agency. The OS manages client lifecycles, structured brand discovery onboarding, and document rendering.

This document registers the system architecture and catalogs all analysis and refactoring modifications completed to date.

---

## 1. Project Stack Catalog

The system is configured as a monorepo utilizing **PNPM Workspaces** and **TypeScript** with the following structural partitions:

* **Frontend Application (`apps/web`)**: 
  - Framework: Next.js 16.2 (React 19, Turbopack)
  - Styling: Tailwind CSS v4, custom utility CSS transitions, and Lucide Icon fonts.
  - Component Library: Radix UI primitives initialized via Shadcn-UI.
  - State: Zustand (client state) and TanStack React Query (server-cached states).
* **Database Client (`packages/db`)**: 
  - ORM: Drizzle ORM wrapping `node-postgres` driver.
  - Target: Hosted Supabase PostgreSQL instance.
* **Authentication Server (`packages/auth`)**: 
  - Provider: Better Auth integrated with Drizzle database tables.
* **Global Schema Valuator (`packages/env`)**: 
  - Provider: `@t3-oss/env-core` and Zod schema validation (segregated into server, web, and native scopes).

---

## 2. Refactoring Phase 1: Architectural Scaffolding

To prepare the repository for product expansion, we structured the web application to follow a **feature-first (co-located)** design. 

The following boundaries and directories were initialized:

### A. Repository Root Docs (`/docs/`)
Created workspaces to capture structural specs:
* `docs/architecture/` — System diagrams and high-level design specifications.
* [docs/database/database_specification.md](file:///d:/KathavachakOS/docs/database/database_specification.md) — Database Implementation schema contract detailing tables, keys, indexes, and soft deletes.
* `docs/design-system/` — Typography, colors, and styling rules.
* [docs/business/domain_design.md](file:///d:/KathavachakOS/docs/business/domain_design.md) — Core business domain design strategy & proposed Drizzle schemas.
* [docs/business/conceptual_erd_model.md](file:///d:/KathavachakOS/docs/business/conceptual_erd_model.md) — Conceptual ERD, domain aggregates, mapping tables, and lifecycle state loops.
* `docs/roadmap/` — Delivery schedules and feature releases.
* `docs/adr/` — Architectural Decision Records.

### B. Feature Boundaries (`apps/web/src/features/`)
Initialized the co-location package boundaries. Each module has folders for `components/`, `hooks/`, `actions/`, `schemas/`, `types/`, `services/`, and `utils/`, with an empty barrel index (`export {};`) serving as the Public API:
* `auth/` — Session credentials, login, and registration.
* `dashboard/` — Workspace widgets and stats grids.
* `clients/` — Storytelling clients management.
* `onboarding/` — Multi-step founder brand discovery questionnaires.
* `documents/` — Document rendering and file builder engines.
* `settings/` — Workspace and profile settings.
* `shared/` — Common logic shared between multiple business features.

### C. Constants & Core Layout Configurations
* **Constants** (`apps/web/src/constants/`): Initialized `routes.ts`, `roles.ts`, `permissions.ts`, and `navigation.ts` to manage application rules.
* **Global Styles** (`apps/web/src/styles/`): Created placeholders `globals.css`, `tokens.css`, and `animations.css` to build style guides cleanly.

---

## 3. Refactoring Phase 2: Premium Application Shell & Layout Routing

We built a responsive, modular application shell in `features/shell/` and structured Next.js routes to inherit it cleanly.

### A. Shell Components (`features/shell/components/`)
* **`AppShell.tsx`**: Orchestrates sidebar navigation (desktop collapse and slide-in mobile drawers).
* **`Sidebar.tsx`**: Controls brand logo headers, navigation structures, and LLPs footers.
* **`Header.tsx`**: Implements minimal top actions bar housing the `<ModeToggle />` (theme switcher) and `<UserMenu />` (Better Auth session controls).
* **`Navigation.tsx`**: Renders links dynamically, matching active routes and child sub-routes.
* **`PageContainer.tsx`**: Embeds page title structures and action button slots with page entry transitions.
* **`ContentContainer.tsx`**: Regulates width configurations (standard, narrow document view, wide tables).
* **`Placeholder.tsx`**: Replaced standard EmptyState to support flexible coming-soon states.

### B. Dashboard Widgets (`features/dashboard/widgets/`)
Extracted operational panels to keep the main pages clean:
* `StatsWidget.tsx` — Metrics for active clients, revenue, and generated assets.
* `RecentActivityWidget.tsx` — Timelines tracing onboarding steps.
* `QuickActionsWidget.tsx` — Stripe-like shortcut buttons to trigger actions.

### C. Dynamic Layout Routing Groups
* Created Next.js Route Group `app/(dashboard)/` to enforce authentication checks server-side.
* Handled login redirection inside `app/(dashboard)/layout.tsx` before wrapping content in `<AppShell />`.
* Removed the global `<Header />` from root `app/layout.tsx` so that public screens (like landing pages or login templates) are clean.
* Set up mock dashboard, clients, onboarding, documents, and settings page segments.

---

## 4. Configuration Contracts

* **Brand Constants** ([config/branding.ts](file:///d:/KathavachakOS/apps/web/src/config/branding.ts)): Centralized name constants (`name: "Kathavachak"`, `legalName: "Kathavachak Studios LLP"`) so they are never hardcoded in HTML markup.
* **Layout Tokens** ([styles/tokens.css](file:///d:/KathavachakOS/apps/web/src/styles/tokens.css)): Isolated layout parameters (`--sidebar-width: 240px`, `--header-height: 56px`), bound dynamically inside `index.css`.
* **Database Partitioning** ([SPLIT_PLAN.md](file:///d:/KathavachakOS/packages/db/src/schema/SPLIT_PLAN.md)): Documented schema separation details to cleanly move the single database schema file into domain files (`auth.ts`, `client.ts`, `onboarding.ts`, etc.) during future database work.
