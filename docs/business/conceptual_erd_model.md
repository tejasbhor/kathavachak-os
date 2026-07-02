# Kathavachak OS — Conceptual Domain & ERD Model

This document maps out the conceptual data model, aggregate boundaries, ownership hierarchies, and lifecycle transition states for the **Kathavachak OS** system.

---

## 1. Entity Relationship Diagram (ERD)

The following Mermaid diagram outlines the entities and relationships in the storytelling business model:

```mermaid
erDiagram
    Workspace ||--o{ User : "member of (WorkspaceMember)"
    Workspace ||--o{ Client : "contains"
    Workspace ||--o{ Service : "defines"
    Workspace ||--o{ Document : "contains"
    Workspace ||--o{ Asset : "stores"
    Workspace ||--o{ Activity : "logs"

    Client ||--o{ Contact : "contains"
    Client ||--o{ Engagement : "signs"
    Client ||--o{ Note : "records"
    Client ||--o{ Tag : "categorized by"

    Service ||--o{ Engagement : "packaged in"
    
    Engagement ||--o{ Deliverable : "tracks output metrics"
    Engagement ||--|| OnboardingSession : "initiates"
    Engagement ||--o{ Document : "produces"
    
    Deliverable }o--o{ Asset : "attaches"
    Document ||--o{ DocumentRevision : "tracks versioning"
    Asset }o--o{ Document : "references"
    User ||--o{ Activity : "performs"
```

---

## 2. Aggregate Model & Ownership Boundaries

To ensure transactional consistency, the system is organized into five main **Domain Aggregates**, each governed by an **Aggregate Root**. Actions on entities inside a boundary must pass through the Root.

```
┌─────────────────────────────────────────────────────────────┐
│ 🏢 WORKSPACE AGGREGATE (Root: Workspace)                    │
│   ├── Members (Internal user assignment mapping)            │
│   └── Settings & Brand configurations                       │
└─────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 👤 CLIENT AGGREGATE (Root: Client)                          │
│   ├── Client Profile (Legal details, status, slug)          │
│   ├── Contacts (Email, phone, stakeholder details)          │
│   ├── Notes (Audit interaction history)                     │
│   └── Tags (Categorization markers)                         │
└─────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 🤝 ENGAGEMENT AGGREGATE (Root: Engagement)                  │
│   ├── Deliverables (Reels, Posts, Newsletters sequence)     │
│   └── Onboarding Sessions (Questionnaire step responses)     │
└─────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 📄 DOCUMENT & ASSET AGGREGATE (Root: Document)              │
│   ├── Document Entity (Welcome letters, NDAs, invoices)     │
│   ├── Document Revisions (Version delta timeline)           │
│   └── Assets (Polymorphic media uploads, logos)             │
└─────────────────────────────────────────────────────────────┘
```

### Aggregate 1: Workspace Aggregate (Root: `Workspace`)
* **Boundary**: Workspace, WorkspaceMember.
* **Rules**:
  - The highest level container of multi-tenancy.
  - All users, clients, services, assets, and documents belong to a Workspace.

### Aggregate 2: Client Aggregate (Root: `Client`)
* **Boundary**: Client, Contact, Note, Tag.
* **Rules**:
  - Contacts, notes, and tags cannot exist without a Client.
  - Deleting a Client cascades and deletes all child contacts and notes.

### Aggregate 3: Engagement Aggregate (Root: `Engagement`)
* **Boundary**: Engagement, Service, Deliverable, OnboardingSession.
* **Rules**:
  - An *Engagement* represents the financial and service agreement between Kathavachak and a Client (e.g. "$5k/mo Founder Storytelling Retainer").
  - Deliverables (individual pieces of content like Reels, Posts) are child resources of the Engagement and sorted sequentially.

### Aggregate 4: Document Aggregate (Root: `Document`)
* **Boundary**: Document, DocumentRevision.
* **Rules**:
  - Documents are HTML-first entities versioned through snapshots.
  - Documents belong to workspaces and can reference clients or engagements.

---

## 3. Domain Lifecycle Transitions

### 🤝 Engagement Lifecycle
```
[ Lead ] ──(Proposal Generated)──> [ Proposal Sent ]
                                         │
                                   (Negotiating)
                                         │
                                         ▼
[ Active Retainer ] <──(Contract Signed)── [ NDA & Agreement ]
        │
(Renewal / Milestone) ──> [ Completed ] 
        │
        └───────────────(Churned)────────> [ Archived ]
```

### 📝 Onboarding Session Lifecycle
```
[ Draft ] ──(Triggered by Service Type)──> [ Link Dispatched ]
                                                   │
                                            (Client Access)
                                                   │
                                                   ▼
[ Approved ] <──(Verify Answers)── [ Steps In Progress / Discovery ]
```

### 📄 Document Lifecycle
```
[ Draft / HTML ] ──(Internal Review)──> [ Awaiting Approval ]
                                                 │
                                           (Sign-off / Lock)
                                                 │
                                                 ▼
[ Shared Link ] <──────(Send Link)────── [ Active Document ]
```
