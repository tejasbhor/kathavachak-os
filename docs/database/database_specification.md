# Database Implementation Specification — Kathavachak OS

This document serves as the implementation contract between the business domain model and the physical database layout. It details tables, columns, constraints, enums, soft delete policies, audit logging, and the Drizzle ORM folder layout.

---

## 1. Global Architectural Conventions

* **Primary Keys**: Generated as UUIDs (`uuid` type in PostgreSQL, using database-level `gen_random_uuid()` defaults).
* **Foreign Keys**: Enforced using strict referential integrity.
  - *Exception*: Audit references (`created_by`, `updated_by`) and authentication links (`user_id`) refer to the `user.id` table, which is typed as `text` by Better Auth.
* **Audit Fields**: Included on all primary data entities:
  - `created_at`: `timestamp("created_at", { withTimezone: true }).defaultNow().notNull()`
  - `updated_at`: `timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()`
  - `created_by`: `text("created_by").references(() => user.id, { onDelete: "set null" })`
  - `updated_by`: `text("updated_by").references(() => user.id, { onDelete: "set null" })`
* **Soft Delete Strategy**: Supported on primary items using a nullable `deleted_at` timestamp. Queries must filter out rows where `deleted_at IS NOT NULL`.
* **JSON Structs**: Persisted in database `jsonb` columns.
* **Database Enums**: Created using native PostgreSQL `pgEnum` lists.

---

## 2. Table Specifications

### 🏢 Workspace Aggregate (Multi-Tenancy Root)

#### `workspace`
The tenant container.
* `id`: `uuid` (Primary Key)
* `name`: `text` (Not Null)
* `slug`: `text` (Unique, Not Null)
* `brand_config`: `jsonb` (Colors, fonts, assets configuration)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

#### `workspace_member`
Many-to-many join linking Users to Workspaces.
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`, Primary Key component)
* `user_id`: `text` (Foreign Key $\rightarrow$ `user.id` with `onDelete: "cascade"`, Primary Key component)
* `role`: `text` (Not Null, e.g. "owner", "admin", "member")
* `created_at`: `timestamp`
* `updated_at`: `timestamp`

---

### 👤 CRM Aggregate

#### `client`
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `company_name`: `text` (Not Null)
* `founder_name`: `text` (Not Null)
* `slug`: `text` (Unique, Not Null)
* `status`: `client_status_enum` (lead, active, paused, churned) (Default: 'lead')
* `brand_config`: `jsonb` (Colors, fonts, assets configuration)
* `became_client_at`: `timestamp` (Nullable)
* `churned_at`: `timestamp` (Nullable)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

#### `client_contact`
Stakeholders linked to a client.
* `id`: `uuid` (Primary Key)
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`)
* `name`: `text` (Not Null)
* `email`: `text` (Not Null, Unique per client contact)
* `role`: `text` (Not Null)
* `phone`: `text` (Nullable)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

#### `note`
CRM notes for recording client interactions.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`, Nullable)
* `engagement_id`: `uuid` (Foreign Key $\rightarrow$ `engagement.id` with `onDelete: "cascade"`, Nullable)
* `content`: `text` (Not Null)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

#### `tag`
Unified tagging entity.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `name`: `text` (Not Null, Unique per workspace)
* `color`: `text` (HEX or color token)

#### `client_tag`
Join table linking Clients and Tags (Many-to-Many).
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`, Primary Key component)
* `tag_id`: `uuid` (Foreign Key $\rightarrow$ `tag.id` with `onDelete: "cascade"`, Primary Key component)

---

### 🤝 Engagement & Deliverables Aggregate

#### `service`
Catalog of agency offerings.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `name`: `text` (Not Null)
* `description`: `text` (Nullable)
* `code`: `text` (Unique, Not Null)
* `workflow_template_id`: `uuid` (Nullable)
* `created_at`: `timestamp`

#### `engagement`
Contracts and retainers mapping directly to Clients.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`)
* `service_id`: `uuid` (Foreign Key $\rightarrow$ `service.id` with `onDelete: "restrict"`)
* `owner_id`: `text` (Foreign Key $\rightarrow$ `user.id` with `onDelete: "set null"`, Nullable)
* `status`: `engagement_status_enum` (lead, proposal, active, completed, churned)
* `reference`: `text` (Unique, Not Null)
* `pricing_model`: `text` (Not Null)
* `billing_interval`: `text` (Not Null)
* `amount_cents`: `integer`
* `start_date`: `timestamp` (Nullable)
* `end_date`: `timestamp` (Nullable)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

#### `deliverable`
Unit of work outputs linked to engagements.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `engagement_id`: `uuid` (Foreign Key $\rightarrow$ `engagement.id` with `onDelete: "cascade"`)
* `name`: `text` (Not Null, e.g. "8 Reels - June Retainer")
* `type`: `deliverable_type_enum` (reel, post, podcast, strategy_session, website_copy)
* `status`: `deliverable_status_enum` (backlog, drafting, client_review, approved, published)
* `sequence`: `integer` (Not Null)
* `due_date`: `timestamp` (Nullable)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

---

### 📄 Document Aggregate

#### `document`
Official agreements, proposals, NDAs, and receipts.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`)
* `engagement_id`: `uuid` (Foreign Key $\rightarrow$ `engagement.id` with `onDelete: "set null"`)
* `type`: `document_type_enum` (welcome_letter, proposal, agreement, nda, invoice, receipt)
* `status`: `document_status_enum` (draft, under_review, approved, locked, archived)
* `template_id`: `text` (Not Null)
* `template_version`: `text` (Not Null)
* `payload`: `jsonb` (The document body data variables)
* `share_token`: `text` (Unique, Nullable)
* `slug`: `text` (Unique, Not Null)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

#### `document_revision`
Audit logs of changes inside documents.
* `id`: `uuid` (Primary Key)
* `document_id`: `uuid` (Foreign Key $\rightarrow$ `document.id` with `onDelete: "cascade"`)
* `payload_snapshot`: `jsonb` (Snapshot of fields at this version)
* `created_at`: `timestamp`
* `created_by`: `text` (User ID who made edits)

---

### 📂 Assets Aggregate

#### `asset`
Generalized uploaded binary files.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `name`: `text` (Not Null)
* `url`: `text` (Not Null)
* `file_type`: `text` (e.g. "image/png")
* `size_bytes`: `integer`
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`, Nullable)
* `engagement_id`: `uuid` (Foreign Key $\rightarrow$ `engagement.id` with `onDelete: "cascade"`, Nullable)
* `document_id`: `uuid` (Foreign Key $\rightarrow$ `document.id` with `onDelete: "cascade"`, Nullable)
* `deliverable_id`: `uuid` (Nullable)
* `deleted_at`: `timestamp` (Nullable)
* *Audit Fields*

---

### 📈 Activity/Timeline Aggregate

#### `activity`
System timeline event logger.
* `id`: `uuid` (Primary Key)
* `workspace_id`: `uuid` (Foreign Key $\rightarrow$ `workspace.id` with `onDelete: "cascade"`)
* `client_id`: `uuid` (Foreign Key $\rightarrow$ `client.id` with `onDelete: "cascade"`, Nullable)
* `engagement_id`: `uuid` (Foreign Key $\rightarrow$ `engagement.id` with `onDelete: "cascade"`, Nullable)
* `actor_id`: `text` (Foreign Key $\rightarrow$ `user.id` with `onDelete: "set null"`)
* `event_type`: `text` (e.g. "client.created")
* `metadata`: `jsonb` (IDs, diffs, values to dynamically generate descriptions in UI)
* `created_at`: `timestamp`

---

## 3. Incremental Implementation Phases

The Drizzle tables will be written and deployed step-by-step:

### Phase 3.1: Core CRM Foundations
* `workspace`, `workspace_member`
* `client`, `client_contact`
* `service`, `engagement`

### Phase 3.2: Operations & Deliveries
* `deliverable`
* `onboarding_session` (simplified questionnaire run)

### Phase 3.3: Assets, Docs, and Activity Streams
* `document`, `document_revision`
* `asset`
* `activity`

### Phase 3.4: Notes, Tags, and Advanced Modules
* `note`, `tag`, `client_tag`
* Reserved directories for workflows, settings, billing, portal.

---

## 4. Drizzle ORM Folder Organization

Modular schemas will be laid out inside `packages/db/src/schema/` as follows:

```text
packages/db/src/schema/
├── auth.ts                  # Better Auth schema tables
├── workspace/
│   ├── table.ts             # workspace, workspace_member
│   ├── relations.ts
│   ├── schema.ts
│   └── index.ts
├── crm/
│   ├── clients/             # client, client_contact
│   └── engagements/         # service, engagement
├── documents/
│   ├── table.ts             # document, document_revision
│   ├── relations.ts
│   ├── schema.ts
│   └── index.ts
├── assets/
│   ├── table.ts             # asset
│   ├── relations.ts
│   ├── schema.ts
│   └── index.ts
├── enums.ts                 # client, engagement, document enums
├── helpers/                 # ids, timestamps, audit, soft-delete helpers
└── index.ts                 # Main re-exports list
```
