# Kathavachak OS — Database Schema Modularization Plan

This plan documents how the database schema in `@KathavachakOS/db` should eventually be refactored and modularized from the current single schema setup into isolated domain tables.

---

## Target Modules & Tables

### 1. `auth.ts`
Holds authentication, session state, and login account links for application users:
- `user` (Core user profile)
- `session` (Active user browser sessions)
- `account` (OAuth credentials and provider associations)
- `verification` (One-time password and magic-link verification codes)

### 2. `client.ts`
Represents the business client records, profiles, and discovery details:
- `client` (Global clients metadata: company name, primary contact, key account owner)
- `client_brand_profile` (Brand identity values, typography guidelines, brand kits, assets)
- `client_discovery` (Audience discovery insights, business goals, and content preferences)

### 3. `onboarding.ts`
Stores details of multi-step onboarding processes:
- `onboarding_session` (Tracks dynamic steps status, current phase, completion metrics)
- `onboarding_responses` (Key-value responses or steps payload submitted by client/user)

### 4. `document.ts`
Details files, generated reports, and official letter assets:
- `document` (Type: invoice, quote, proposal, welcome letter, receipt, NDA, agreement)
- `document_revision` (Tracks historical changes, print logs, and PDF output associations)
- `document_share` (Public link tokens, credentials, and access expiration details)

### 5. `service.ts`
Manages project service scopes, packages, and custom delivery catalogs:
- `service_scope` (Service protocols, reporting configurations, standard terms)
- `service_package` (Pre-defined content marketing, strategy, or writing bundles)

### 6. `project.ts`
Maintains operational lifecycle states:
- `project` (Active delivery scopes, milestones, deadlines)
- `project_milestone` (Key delivery points, client feedback loops, approval states)
