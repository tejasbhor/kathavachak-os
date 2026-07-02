# Business Domain Design — Kathavachak OS

This document outlines the core business entities, their relational mapping, and the simplified modular Drizzle ORM schema specification for **Kathavachak OS** to establish a firm database foundation.

---

## 1. Core Domain Entities

```mermaid
erDiagram
    Workspace ||--o{ User : "member of (WorkspaceMember)"
    Workspace ||--o{ Client : "contains"
    Workspace ||--o{ Service : "defines"
    Workspace ||--o{ Document : "contains"
    Workspace ||--o{ Asset : "stores"

    Client ||--o{ Contact : "has"
    Client ||--o{ Engagement : "signs"
    Client ||--o{ Note : "records"
    Client ||--o{ Tag : "tagged by"

    Service ||--o{ Engagement : "defines template details"
    Engagement ||--o{ Deliverable : "deconstructs into outputs"
    Engagement ||--o{ Document : "produces"
```

### 🏢 Workspace (Tenant Root)
* **What is it?** The multi-tenancy boundary. Supports future agency scaling or white-labeled portals.
* **Fields**:
  - `id`: unique UUID key.
  - `name`: company/workspace name.
  - `slug`: workspace URL route token (lowercase alphanumeric).
  - `brandConfig`: JSON colors, fonts, layout styles.

### 👤 Client (CRM)
* **What is it?** High-profile founder profile signed under a Workspace.
* **Fields**:
  - `id`: unique UUID key.
  - `workspaceId`: references Workspace.
  - `companyName`: legal/trading name.
  - `founderName`: primary founder contact.
  - `slug`: unique URL token.
  - `status`: lead, active, paused, churned.
  - `becameClientAt` / `churnedAt`: lifecycle timestamps.

### 🤝 Engagement
* **What is it?** Active financial and delivery retainer contract.
* **Fields**:
  - `id`: unique UUID key.
  - `workspaceId`: references Workspace.
  - `clientId`: references Client.
  - `serviceId`: references Service.
  - `ownerId`: references internal account manager User.
  - `status`: lead, proposal, active, completed, churned.
  - `reference`: unique contract reference (e.g. `ENG-2026-001`).
  - `pricingModel` / `billingInterval` / `amountCents`: retainer metrics.

### 🚀 Deliverable
* **What is it?** Tactical content creation output linked to an Engagement (replaces Projects).
* **Fields**:
  - `id`: unique UUID key.
  - `workspaceId`: references Workspace.
  - `engagementId`: references Engagement.
  - `name`: e.g. "8 Reels - June Retainer".
  - `type`: reel, post, podcast, strategy_session, website_copy.
  - `status`: backlog, drafting, client_review, approved, published.
  - `sequence`: integer for deterministic ordering.

### 📄 Document
* **What is it?** HTML-first official records (agreements, NDAs, proposals, invoices).
* **Fields**:
  - `id`: unique UUID key.
  - `workspaceId`: references Workspace.
  - `clientId`: references Client.
  - `engagementId`: references Engagement (optional).
  - `type` / `status` / `templateId` / `templateVersion`: layout identifiers.
  - `payload`: JSON fields payload.
  - `shareToken`: unique URL share key.

### 📂 Asset
* **What is it?** Centralized file registry linked polymorphically to client properties.
* **Fields**:
  - `id`: unique UUID key.
  - `workspaceId`: references Workspace.
  - `url` / `fileType` / `sizeBytes`: binary storage metrics.
  - `clientId` / `engagementId` / `documentId` / `deliverableId`: polymorphic optional linkages.

---

## 2. Directory Layout & Registry

Schemas are organized by domain folders inside `packages/db/src/schema/`:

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
