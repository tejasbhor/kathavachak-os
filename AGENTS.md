# KathavachakOS

This file provides context about the project for AI assistants.

## Project Overview

- **Ecosystem**: Typescript

## Tech Stack

- **Runtime**: none
- **Package Manager**: pnpm

### Frontend

- Framework: next
- CSS: tailwind
- UI Library: shadcn-ui
- State: zustand

### Backend

- Framework: self
- Validation: zod

### Database

- Database: postgres
- ORM: drizzle

### Authentication

- Provider: better-auth

### Additional Features

- Testing: vitest-playwright
- AI: vercel-ai
- Email: resend
- Job Queue: inngest

## Project Structure

```
KathavachakOS/
├── apps/
│   ├── web/         # Frontend application
├── packages/
│   ├── auth/        # Authentication
│   └── db/          # Database schema
```

## Common Commands

- `pnpm install` - Install dependencies
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm test` - Run tests
- `pnpm db:push` - Push database schema
- `pnpm db:studio` - Open database UI

## Maintenance

Keep AGENTS.md updated when:

- Adding/removing dependencies
- Changing project structure
- Adding new features or services
- Modifying build/dev workflows

AI assistants should suggest updates to this file when they notice relevant changes.

---

## Permanent Engineering & Development Principles

Every implementation must assume this codebase is a long-term production SaaS platform. Ensure changes are clean, scalable, modular, secure, and production-ready.

### 1. Architectural Integrity & System-Wide Impact
- **Think Before You Build**: Never write code immediately. Understand the business requirements, trace existing models/schemas/actions, and design an implementation plan first.
- **Never Assume**: Trace paths, inspect code, and read actual implementations. If unsure, stop and clarify.
- **Respect Existing Architecture**: Fits changes cleanly into established folder structures, abstractions, validation structures, and naming conventions. Never build duplicate parallel logic.
- **System-Wide Consistency**: Design changes to flow cleanly from single configurations or tokens (e.g. typography updates, permissions, navigation definitions).
- **Single Source of Truth**: All configurations (colors, navigation, enums, workflow steps, packaging definitions) should exist in a single location. Change in one place must propagate automatically.

### 2. Scalable Component & Data Modeling
- **Reusable Building Blocks**: Build highly configurable components (e.g., general `DataTable`, `EmptyState`, `ConfirmationDialog`) rather than single-use specific pages.
- **Database First**: Understand the domain model and define validation/database schemas before creating user interfaces.
- **Strong Typing**: Strictly avoid `any` or loose types. Pair typescript models with Zod schemas for end-to-end client-server validation.
- **Modular Autonomy**: Keep features self-contained. Place UI components, hooks, actions, validations, and types together under their own domain folders.

### 3. Production Quality & Accessibility
- **WCAG AA / Accessibility Default**: Maintain compliant contrast ratios (minimum 4.5:1 for normal text), proper heading hierarchy, semantic HTML tags, dynamic screen-reader attributes (e.g. `aria-pressed`, `aria-checked`, `role="progressbar"`), and visible keyboard focus states.
- **No Technical Debt**: Avoid console logs, duplicate files, dead code, magic strings, and loose "TODO" blocks.
- **Multi-Role Ready**: Design layouts and permissions dynamically around roles (Super Admin, RM, Client, etc.) rather than hardcoded client pages.
- **Explain Architectural Rationale**: Document the *why* behind design and backend decisions, not just the *what*.

### 4. Testing & Quality Assurance
- **Test Coverage**: Maintain high coverage for critical business logic, database migrations, and permission checks. Unit tests for utilities, hooks, and schema validations are mandatory.
- **E2E Testing**: Use Playwright for end-to-end workflow testing. Ensure critical paths (client onboarding, engagement creation, document upload) have automated coverage.
- **Type Safety**: All TypeScript configurations must remain strict. No `any` types, no `// @ts-ignore` comments, and all runtime errors must be caught at compile time.
- **Security Audits**: Regularly review authentication flows, permission checks, and data validation layers. Never trust client-side validation alone.

### 5. Documentation & Knowledge Sharing
- **API Documentation**: Maintain up-to-date API docs for all public endpoints, including request/response schemas, error codes, and rate limits.
- **Architecture Diagrams**: Update system architecture diagrams when adding new services, integrations, or significant data flows.
- **Onboarding Docs**: Keep developer onboarding documentation current with setup instructions, environment variables, and development workflows.
- **Change Logs**: Record significant changes in AGENTS.md and commit messages to ensure historical context is preserved.
### 6. Performance & Optimization
- **Lazy Loading**: Implement code splitting and dynamic imports for large modules and components to reduce initial bundle size.
- **Caching Strategy**: Use proper caching headers, database query caching, and client-side state management to minimize redundant data fetching.
- **Database Optimization**: Write efficient queries with proper indexing, avoid N+1 problems, and monitor slow query performance.
- **Asset Optimization**: Optimize images, fonts, and static assets with appropriate compression and loading strategies.
- **Monitoring & Logging**: Set up production monitoring, error tracking, and performance analytics to identify and address bottlenecks.