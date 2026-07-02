# Kathavachak OS — Product Roadmap

**Last Updated**: July 2026  
**Status**: Active Development

---

## North Star

> Build the complete Client Onboarding Platform first.  
> The internal dashboard exists only to review what clients submit.  
> Everything else is Phase 3.

---

## Phase 1 — Public Client Experience ← **Current Focus**

The first product a client ever touches. This is what makes Kathavachak feel premium.

| Feature | Status | Notes |
|---|---|---|
| 🌐 Landing Page (Hero, Mission, Services) | ⬜ Not Started | Premium Apple-like design |
| 📖 About Kathavachak (Story, Team, Mission) | ⬜ Not Started | Trust building section |
| ⚙️ Services Showcase (Founder Brand, LinkedIn, Podcast...) | ⬜ Not Started | Visual package cards |
| 🗓️ Workflow / Process Timeline | ⬜ Not Started | Day 1 → Publishing |
| 📋 Expectations Page (Communication, Revisions, Deadlines) | ⬜ Not Started | Sets client expectations |
| ❓ FAQ Section | ⬜ Not Started | Reduces friction |
| 📝 Multi-step Onboarding Form | ⬜ Not Started | JSON stored in `onboarding_session` |
| ✅ Success / Welcome Page | ⬜ Not Started | Post-submission experience |
| 📧 Automated Welcome Email | ⬜ Not Started | Via Resend |

**Route Group**: `app/(public)/`

---

## Phase 2 — Internal Dashboard

Only for Kathavachak staff. Minimum viable to review client submissions.

| Feature | Status | Notes |
|---|---|---|
| 🔐 Login / Auth | ✅ Scaffolded | Better Auth connected |
| 📊 Dashboard | ✅ Shell built | Needs real widgets |
| 👥 Client List & Workspace | ✅ Built | Phase 1 CRM complete |
| 📬 Onboarding Submissions Inbox | ⬜ Not Started | Review + Approve |
| 🔍 JSON Viewer (Onboarding Responses) | ⬜ Not Started | Pretty-print responses |
| 📄 Generate Welcome Letter | ⬜ Not Started | From onboarding JSON |

---

## Phase 3 — Operations

After Phase 1 and Phase 2 are in production.

| Feature | Status | Notes |
|---|---|---|
| 🤝 Engagements | ⬜ Deferred | DB schema ready |
| 📄 Document Engine | ⬜ Deferred | HTML → PDF → Email |
| 🎥 Deliverables | ⬜ Deferred | Reels, Posts, Podcasts |
| 💰 Billing / Invoices | ⬜ Deferred | |
| 📈 Analytics | ⬜ Deferred | |

---

## Architecture Confidence

| Layer | Decision | Confidence |
|---|---|---|
| Monorepo (pnpm + Turborepo) | ✅ Keep | 100% |
| Next.js App Router | ✅ Keep | 100% |
| Better Auth | ✅ Keep | 100% |
| Drizzle + Supabase | ✅ Keep | 100% |
| Feature-based folder architecture | ✅ Keep | 100% |
| Database schema direction | ✅ Keep | 95% |
| Document engine (HTML-first) | ✅ Keep | 100% |
| App shell & dashboard | ✅ Keep | 100% |

**What changed**: Build order only. Not the architecture.

---

## Route Structure (Revised)

```text
app/
├── (public)/               ← Client-facing, no auth required
│   ├── page.tsx            ← Landing
│   ├── onboarding/
│   │   ├── page.tsx        ← Multi-step form
│   │   └── success/
│   │       └── page.tsx    ← Welcome page
│
├── (dashboard)/            ← Staff-only, auth required
│   ├── dashboard/
│   ├── clients/
│   ├── documents/
│   └── settings/
│
└── login/                  ← Auth entry point
```

---

## Onboarding Form Steps (Spec)

Data stored as JSON in `onboarding_session.responses`:

```json
{
  "basicInfo": {
    "fullName": "",
    "email": "",
    "phone": "",
    "companyName": "",
    "website": ""
  },
  "brandIdentity": {
    "brandDescription": "",
    "uniqueValue": "",
    "brandPersonality": [],
    "existingAssets": ""
  },
  "audience": {
    "targetAudience": "",
    "ageRange": "",
    "platforms": [],
    "painPoints": ""
  },
  "goals": {
    "primaryGoal": "",
    "sixMonthTarget": "",
    "successLooksLike": ""
  },
  "contentPreferences": {
    "contentTypes": [],
    "postingFrequency": "",
    "toneOfVoice": [],
    "topicsToAvoid": ""
  },
  "competitors": {
    "admiredCreators": "",
    "competitors": "",
    "differentiators": ""
  },
  "resources": {
    "existingContent": "",
    "mediaAvailable": [],
    "teamInvolved": ""
  },
  "finalNotes": {
    "anythingElse": "",
    "referredBy": "",
    "agreedToTerms": false
  }
}
```
