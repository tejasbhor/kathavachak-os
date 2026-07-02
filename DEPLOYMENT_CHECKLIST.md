# Production Deployment Checklist: KathavachakOS

This checklist outlines the absolute verification gates required to deploy, bootstrap, and run the KathavachakOS platform live.

---

## Phase 1: Pre-Deployment Build Verification
- [ ] **TypeScript Type Safety**: Run `pnpm run check-types` in the workspace root. Must compile successfully with zero errors.
- [ ] **Next.js Compilation**: Run `pnpm build` in the workspace root. Ensure all static routes build and pre-render without warnings.
- [ ] **Code Hygiene**:
  - [ ] No `console.log()` statements left in database models or action code.
  - [ ] No `TODO` or `FIXME` comments left on critical business execution paths.
  - [ ] No local mock keys or debug configuration flags remain active.

---

## Phase 2: Supabase (Postgres Database) Setup
- [ ] **Create Supabase Project**: Log into Supabase dashboard, create a new project in the desired AWS/GCP region.
- [ ] **Retrieve Connection Strings**:
  - [ ] Copy the direct connection string (port 5432) for running initial schema pushes.
  - [ ] Copy the pooler connection string (port 6543) for serverless API runtime.
- [ ] **Enable SSL & SSL Mode Configuration**: Configure database access mode to require SSL connection encryption (`sslmode=require`).
- [ ] **Push Schema**: Run `pnpm db:push` from the monorepo root to push the migrations, enums, deliverables, and audit log tables into Supabase.
- [ ] **Bootstrap Super Admin**:
  - [ ] Set `ALLOW_SEEDING="true"` and specify seed admin credentials: `SEED_SUPER_ADMIN_EMAIL`, `SEED_SUPER_ADMIN_PASSWORD`, and `SEED_SUPER_ADMIN_NAME` locally or on the host machine.
  - [ ] Execute `pnpm db:seed` to register the Super Admin account in the production database.
  - [ ] Confirm Super Admin insertion in the `user` table.
  - [ ] Unset the seeding env variables immediately.

---

## Phase 3: Better Auth & Cookies Settings
- [ ] **Generate Secrets**: Set `BETTER_AUTH_SECRET` to a random 32-character string.
- [ ] **Configure Trusted Origins**: Set `CORS_ORIGIN` and `BETTER_AUTH_URL` to match your Vercel deployment domain (e.g. `https://os.kathavachak.com`).
- [ ] **Verify Production Cookie Flags**: Confirm Better Auth secures cookie attributes under HTTPS (Better Auth automatically applies `Secure` and `SameSite=Lax` headers based on host header inspection in production mode).

---

## Phase 4: Vercel Hosting Configuration
- [ ] **Import Repository**: Connect GitHub account and import the repository into the Vercel dashboard.
- [ ] **Configure Build Settings**:
  - [ ] Framework preset: `Next.js`
  - [ ] Root Directory: `./` (Vercel automatically detects root-level monorepos).
  - [ ] Build Command: `pnpm build`
  - [ ] Output Directory: `apps/web/.next`
- [ ] **Setup Environment Variables**: Declare all environment variables in Vercel settings (copy values from production `.env.example`).
- [ ] **Trigger Build**: Run deployment build and verify Vercel completes with a live output URL.

---

## Phase 5: Post-Deployment End-to-End Functional Test
Once live, perform these manual tests in an incognito window:
- [ ] **Super Admin Authentication**:
  - [ ] Log in with seeded Super Admin email and password at `https://[your-domain]/login`.
  - [ ] Verify redirects to dashboard.
- [ ] **Session Persistence**: Refresh the tab and confirm that the user remains signed in.
- [ ] **Client Workspace Creation**:
  - [ ] Navigate to Client Directory, click "Register Client".
  - [ ] Register a new client profile. Confirm a client row is written, an onboarding link is generated, and a creation audit log is inserted.
- [ ] **Guest Onboarding Onboarding**:
  - [ ] Copy the client onboarding URL and open it in a clean incognito tab.
  - [ ] Verify validation errors prevent progressing steps when mandatory fields are skipped.
  - [ ] Complete onboarding and hit submit. Confirm the success view is rendered and a welcome email is sent via Resend.
- [ ] **Submission Review Loop**:
  - [ ] Log in as Super Admin.
  - [ ] Navigate to `/submissions` and locate the client's submitted response details.
  - [ ] Click "Approve Onboarding".
  - [ ] Verify that client status updates to `ACTIVE` (uppercase), an approval audit log is created, and the client directory is updated.
- [ ] **Log Out Flow**: Click profile menu in sidebar and sign out. Verify session cookies are cleared and user is redirected to `/login`.
