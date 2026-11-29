# Security Audit Report — PAVAN INTERIORS

Date: 2026-11-29  
Project root: `C:\Users\pavan\Desktop\pavan-interiors`  
Audit type: static source/config review, dependency audit, local build verification, repository/history availability check  
Status labels used: `PASS`, `FAIL`, `WARNING`, `NEEDS MANUAL VERIFICATION`

## Executive summary

- Overall posture: **WARNING / not ready to sign off as production-secure until live Supabase and hosting settings are verified and the two application failures below are fixed.**
- No real secret values were found in source, config or built assets. No service-role key or private token is referenced by the frontend.
- Repository history and dedicated secret scanners could not be checked: this directory is not a git repository, and `gitleaks`, `git-secrets` and `trufflehog` are unavailable.
- Automated dependency audit is clean: `npm audit` reported `0 vulnerabilities`.
- Lint, TypeScript check and production build passed. The build has only the existing chunk-size warning.
- Critical application findings:
  - `FAIL`: client-side admin gating trusts JWT metadata and diverges from the database admin source.
  - `FAIL`: two public forms use `insert(...).select('id')` while RLS provides no public SELECT policy for those tables.
- No application source, database, auth setting or deployment was modified for this audit. The verification build regenerated `dist` only.

## Scope and method

Reviewed:

- Project structure and package metadata.
- `npm audit`, `npm outdated`, `npm run lint`, standalone TypeScript check and `npm run build`.
- Environment template, Vite env usage, `.gitignore` and built asset exposure.
- Supabase client config, auth context, admin guard, admin login and admin dashboard.
- Public forms, quotation flow, budget calculator, review submission and image upload flow.
- `supabase/schema.sql` RLS policies, grants and storage policies.
- Browser storage, external links, URL-hash config parsing and dangerous DOM sinks.
- Git availability and filename-only secret-pattern scanning. No matched secret values are reproduced in this report.

Not reviewed:

- Live Supabase project settings, applied policies and real production data.
- Hosting-provider security headers, WAF, rate limits and deployment environment values.
- Git history, because no `.git` repository exists in this workspace.
- Deployed production site behavior.

## Tooling results

| Check | Status | Result |
|---|---|---|
| Node / npm versions | PASS | Node `v24.19.0`, npm `11.17.0` |
| `npm audit` | PASS | `0 vulnerabilities` |
| `npm outdated` | WARNING | `typescript` current `6.0.3`, latest `7.0.2`; no blind upgrade performed |
| `npm run lint` | PASS | ESLint completed without errors |
| `npx tsc -p tsconfig.app.json --noEmit --incremental false --pretty false` | PASS | No type errors |
| `npm run build` | PASS | Build succeeded; chunk-size warning only |
| Git availability | NEEDS MANUAL VERIFICATION | Directory is not a git repository; history scan impossible |
| `gitleaks` / `git-secrets` / `trufflehog` | NEEDS MANUAL VERIFICATION | All unavailable locally |
| Filename-only secret-pattern scan | PASS | No service-role, full SendGrid-token, JWT-style, AWS, Google API or Slack token patterns found in source/config. Broad `SG.` substring matches in minified bundles/JPEGs were false positives; full token pattern found `0` files |
| `.env` files | PASS / WARNING | Only `.env.example` exists; no `.env`, `.env.local` or production env file in workspace. Ignore coverage is incomplete for `.env` and `.env.*` |

## Findings

### 1. Authentication and authorisation

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| AUTH-01 | FAIL | High | Client-side admin state trusts JWT metadata before checking the authoritative `admins` table. A user whose metadata contains `role = admin` is treated as admin in the UI even if they are not in the `admins` table. This diverges from server-side RLS, which correctly uses `public.is_admin()` and the `admins` table. | `src/context/AuthContext.tsx:33-43`; `supabase/schema.sql:8-15`; `supabase/schema.sql:186-192` |
| AUTH-02 | PASS | High | Admin routes are gated in the UI by `AdminGuard`, and the dashboard itself is wrapped in `AdminGuard`. Unauthenticated users redirect to login; non-admin users redirect to denied. | `src/components/AdminGuard.tsx:5-26`; `src/pages/AdminDashboard.tsx:491-493`; `src/App.tsx:56-58` |
| AUTH-03 | PASS | High | Admin sign-in uses real Supabase email/password authentication. No local password, hardcoded bypass, demo admin credential or service-role key was found. | `src/context/AuthContext.tsx:76-84`; `src/pages/AdminLogin.tsx:44-55`; `src/lib/supabase.ts:3-16` |
| AUTH-04 | PASS | High | Server-side SQL admin authorisation is based on table membership, not metadata. `is_admin()` is `security definer` with fixed `search_path`, reducing search-path hijack risk. | `supabase/schema.sql:8-15`; `supabase/schema.sql:186-200` |
| AUTH-05 | WARNING | Medium | Login errors are displayed as raw Supabase error strings. This is not XSS because React renders them as text, but it can disclose internal auth details. | `src/pages/AdminLogin.tsx:51-53`, `:76-79` |
| AUTH-06 | WARNING | Medium | Sign-out calls `supabase.auth.signOut()` but does not explicitly show a post-logout confirmation on the denied page. Supabase session state should drive UI state; verify sign-out behavior in the deployed app. | `src/context/AuthContext.tsx:81-84`; `src/pages/AdminDenied.tsx:6-14` |
| AUTH-07 | NEEDS MANUAL VERIFICATION | High | Supabase Auth settings must be verified live: email confirmation, password strength, leaked-password protection, login rate limiting/lockout, MFA for admins, session lifetime, redirect URLs and allowed origins. | Not visible in source |

### 2. Supabase RLS, grants and data exposure

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| RLS-01 | PASS | High | RLS is enabled on all 13 application tables. | `supabase/schema.sql:172-184` |
| RLS-02 | PASS | High | Public SELECT policies are limited: active projects/services/property types/pricing/materials/rates, verified-or-demo reviews, and public site content. Customer tables have no public SELECT policy. | `supabase/schema.sql:218-264`, `:270-292` |
| RLS-03 | PASS | Medium | Public INSERT policies exist only where intended: bookings, enquiries, estimates, reviews and studio configs. Reviews must be `verified = false and demo = false`; duplicated client payload enforces the same values. | `supabase/schema.sql:194-216`, `:254-256`, `:286-288`; `src/components/Forms.tsx:425-433` |
| RLS-04 | FAIL | High | `bookings` and `estimates` insert with `select('id')` but no public SELECT policy exists for those rows. With deployed RLS this can fail or return no row; adding a broad SELECT policy to make it work would expose customer records. | `src/components/Forms.tsx:129`; `src/components/BudgetCalculator.tsx:195`; `supabase/schema.sql:194-216` |
| RLS-05 | WARNING | Medium | Broad table privileges are granted to `anon` and `authenticated` for SELECT/INSERT/UPDATE/DELETE. Safety depends entirely on RLS policies being applied correctly in production. | `supabase/schema.sql:169-170` |
| RLS-06 | PASS | Medium | Public read/write policies generally include both `anon` and `authenticated` where needed; admin policies use `authenticated` plus `public.is_admin()`. | `supabase/schema.sql:186-292` |
| RLS-07 | NEEDS MANUAL VERIFICATION | High | Verify that `supabase/schema.sql` has been applied to the live project and that no temporary permissive policies remain. Test with an anon client that public users cannot SELECT from `bookings`, `enquiries`, `estimates`, `studio_configs` or `admins`. | Live Supabase dashboard/API |
| RLS-08 | NEEDS MANUAL VERIFICATION | Medium | Verify CORS/allowed origins, PostgREST exposure, database roles, backups and audit logging in the live project. | Live Supabase dashboard |

### 3. Forms, input validation and anti-abuse

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| FORM-01 | PASS | Medium | Client-side validation checks required fields, email format, 10-digit Indian mobile numbers, minimum text lengths and numeric ranges. | `src/components/Forms.tsx:100-114`, `:348-358`, `:414-418`; `src/components/BudgetCalculator.tsx:166-170`; `src/lib/utils.ts:33-35` |
| FORM-02 | PASS | Medium | Database constraints independently enforce key field formats and lengths. | `supabase/schema.sql:17-56`, `:110-165` |
| FORM-03 | WARNING | Medium | Validation is client-side plus DB constraints; no server-side honeypot, CAPTCHA, rate limit or worked-example anti-spam control is visible in the repo. | Source review; live edge/WAF config unknown |
| FORM-04 | WARNING | Medium | Raw Supabase error strings are shown to users in booking, quotation, contact, review, admin dashboard, CRUD manager and quote modal flows. Use generic user messages and log sanitized diagnostics instead. | `src/components/Forms.tsx:132`, `:278`, `:377`, `:436`; `src/components/BudgetCalculator.tsx:198`; `src/pages/AdminDashboard.tsx:71`; `src/components/admin/CrudManager.tsx:162`, `:179`, `:196`; `src/components/studio3d/QuoteModal.tsx:87`, `:92` |
| FORM-05 | WARNING | Medium | Quotation and contact forms build WhatsApp `wa.me` links from site content. The phone number is digit-filtered and the text is URL-encoded; verify the admin-controlled `whatsapp` value is trusted and reviewed because it is stored in public site content. | `src/components/Forms.tsx:140-143`; `src/components/BudgetCalculator.tsx:206-208`; `src/components/WhatsAppButton.tsx:22-30` |

### 4. File upload and storage

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| STOR-01 | PASS | High | Storage writes are restricted by RLS to authenticated admins; no public upload policy exists. | `supabase/schema.sql:311-322` |
| STOR-02 | PASS | Medium | Bucket policy allows public reads only from `project-images`, which is expected for site imagery. | `supabase/schema.sql:294-309` |
| STOR-03 | PASS | Medium | Bucket is configured with a 5 MiB limit and JPEG/PNG/WebP MIME allowlist in SQL. Verify this matches the live bucket. | `supabase/schema.sql:294-305` |
| STOR-04 | WARNING | Medium | Client upload sanitizes the filename but does not explicitly pre-check MIME type or size, and uses `upsert: true`, which can overwrite an object if the same timestamped path is reused. | `src/components/admin/CrudManager.tsx:187-200` |
| STOR-05 | NEEDS MANUAL VERIFICATION | High | Verify live bucket settings, anti-virus/malware scanning if available, public URL behavior, object versioning/backups and that anonymous users cannot write. | Live Supabase Storage settings |

### 5. Secrets, environment and configuration

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| ENV-01 | PASS | High | Frontend uses only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. `VITE_*` vars are browser-exposed by design; no private key is required by the client. | `src/lib/supabase.ts:3-16`; `.env.example:1-3` |
| ENV-02 | PASS | High | No service-role key, JWT-style token, full SendGrid token, AWS key, Google API key or Slack token pattern was found in source/config/build output using filename-only scanning. | Secret-pattern scan results above |
| ENV-03 | PASS | Medium | Only `.env.example` exists in the workspace; it contains placeholders, not real values. | `.env.example:1-3` |
| ENV-04 | WARNING | Medium | `.gitignore` ignores `*.local`, so `.env.local` is covered, but it does not ignore `.env` or other `.env.*` files such as `.env.production`. Add explicit ignore rules before any future git initialization. | `.gitignore:10-13` |
| ENV-05 | PASS | Medium | Vite build-time site URL logic uses `process.env` during build only; it is not emitted as browser runtime config except in generated sitemap/robots URLs. | `vite.config.ts:19-27`, `:33-57` |
| ENV-06 | NEEDS MANUAL VERIFICATION | High | Verify production env values on the host without printing them: Supabase URL, anon key and `VITE_SITE_URL`. Confirm no private keys are configured as `VITE_*`. | Hosting dashboard |
| ENV-07 | NEEDS MANUAL VERIFICATION | High | Git history could not be scanned because the workspace is not a git repository. If a repository exists elsewhere, scan history before publishing. | Git availability result |

### 6. Injection, XSS and browser storage

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| XSS-01 | PASS | High | No `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval()` or `new Function()` was found in `src`. | Targeted code search |
| XSS-02 | PASS | Medium | Dynamic values are rendered by React as text/props; no direct HTML injection sink was found. | Source review |
| XSS-03 | PASS | Low | JSON-LD in `index.html` is static and contains no user-controlled data. | `index.html:30-39` |
| XSS-04 | PASS | Medium | External `target="_blank"` WhatsApp links use `rel="noreferrer"`, which also implies `noopener` in modern browsers. | `src/components/Forms.tsx:155`; `src/components/BudgetCalculator.tsx:385`; `src/pages/Contact.tsx:73-74`; `src/pages/Book.tsx:48`; `src/components/WhatsAppButton.tsx:29-30` |
| STORE-01 | PASS | Medium | `localStorage` is used only for studio design snapshots via `pavan_studio_designs_v2`. No tokens, passwords or customer records are stored there by the app. | `src/lib/utils.ts:39-54`; `src/context/StudioContext.tsx:17`, `:53-59` |
| STORE-02 | PASS | Low | Shared design URLs parse a JSON config from the URL hash and normalize it before use. No DOM injection sink is involved; verify `normalizeConfig()` remains strict if expanded. | `src/context/StudioContext.tsx:43-50`, `:54` |

### 7. Dependencies, build and deployment hardening

| ID | Status | Severity | Finding | Evidence |
|---|---|---|---|---|
| DEPS-01 | PASS | High | `npm audit` found `0 vulnerabilities`. | Tool result |
| DEPS-02 | WARNING | Low | `typescript` is behind the latest major (`6.0.3` vs `7.0.2`). No upgrade performed because the user requires approval before upgrades. | `npm outdated`; `package.json:35` |
| DEPS-03 | PASS | Medium | No suspicious custom scripts, preinstall/postinstall hooks, git dependencies or local file dependencies were found in `package.json`. | `package.json:6-38` |
| BUILD-01 | PASS | Medium | Lint, typecheck and production build passed. | Tool results |
| BUILD-02 | WARNING | Low | Build emits chunks over 500 kB, mainly the 3D canvas. This is performance/availability rather than a direct vulnerability; consider approved code-splitting later. | Build output |
| DEPLOY-01 | NEEDS MANUAL VERIFICATION | High | No `vercel.json`, `netlify.toml`, `firebase.json`, Cloudflare config or `_headers` file exists. Security headers and CSP must be configured at the hosting layer. | Hosting config search |
| DEPLOY-02 | NEEDS MANUAL VERIFICATION | High | Verify HTTPS enforcement, HSTS, CSP, `X-Content-Type-Options`, `X-Frame-Options`/frame ancestors, Referrer-Policy, Permissions-Policy and bot/rate-limit protection on the deployed host. | Hosting dashboard |
| DEPLOY-03 | NEEDS MANUAL VERIFICATION | Medium | Verify the deployed bundle matches a clean build and that no debug endpoints, stale assets or source maps are exposed. | Production site/CDN |
| TEST-01 | WARNING | Low | No automated test script is configured in `package.json`; security regressions in auth/RLS flows would benefit from smoke tests. | `package.json:6-11` |

## Prioritised remediation plan — not applied

Approval is required before any change below is implemented.

1. **P0 — fix admin role source (`AUTH-01`)**  
   Remove the metadata shortcut in `src/context/AuthContext.tsx:33-37` and rely on the `admins` table/RLS as the single source of truth. Keep UI gating as a convenience only; never treat it as authorisation.

2. **P0 — fix insert-returning-ID pattern (`RLS-04`)**  
   Replace `insert(...).select('id')` in `src/components/Forms.tsx:129` and `src/components/BudgetCalculator.tsx:195` with a safe reference strategy that does not require public SELECT on customer tables. Prefer a narrowly scoped RPC/security-definer function or a client-generated reference; do not add broad public SELECT policies.

3. **P1 — harden secret/file hygiene (`ENV-04`)**  
   Add explicit ignore rules for `.env` and `.env.*` while keeping `.env.example` tracked.

4. **P1 — sanitise user-facing errors and logs (`FORM-04`, `AUTH-05`, cleanup finding)**  
   Show generic messages to users; log only sanitized diagnostics. Remove or redact the full `Error`/`ErrorInfo` logging in `src/pages/Studio3D.tsx:21-23`.

5. **P1 — verify and configure anti-abuse controls (`FORM-03`, `AUTH-07`, `DEPLOY-02`)**  
   Configure Supabase Auth rate limits, password policy, email confirmation and admin MFA; add hosting-level rate limiting/bot protection if available.

6. **P2 — harden uploads (`STOR-04`)**  
   Add client-side MIME/size checks as UX only, avoid `upsert: true`, and continue relying on server-side bucket policy/RLS as the real control. Verify live bucket settings.

7. **P2 — security headers and dependency hygiene (`DEPLOY-01`, `DEPLOY-02`, `DEPS-02`, `TEST-01`)**  
   Add host-level CSP and headers, consider TypeScript 7 only after compatibility testing, and add auth/RLS smoke tests.

## Manual verification checklist before production sign-off

- [ ] `supabase/schema.sql` applied to the live project; RLS enabled on all tables.
- [ ] No permissive leftover policies; anon cannot SELECT customer tables.
- [ ] Admin account exists in `auth.users` and has a matching row in `public.admins`.
- [ ] App admin metadata shortcut removed or confirmed irrelevant.
- [ ] Booking and estimate submission works without public SELECT policies.
- [ ] Supabase Auth: password policy, email confirmation, rate limiting, MFA and redirect URLs verified.
- [ ] Storage bucket `project-images`: public/private flags, size limit, MIME allowlist and RLS verified.
- [ ] Production env contains only public `VITE_*` values; no service-role/private tokens.
- [ ] HTTPS, HSTS, CSP and security headers configured at the host.
- [ ] Git history secret scan performed wherever the real repository lives.
- [ ] Deployed bundle and CDN contain no stale debug assets or source maps.

## Conclusion

No exposed secrets or broad injection sinks were found, and the local dependency/build checks passed. However, the client-side admin role shortcut and the `insert().select('id')` pattern are real findings that must be fixed. Production security additionally depends on live Supabase policies/auth settings and hosting-level protections that cannot be verified from this workspace.

No fixes were applied during this audit. Ask for approval before implementing the remediation plan or touching live Supabase/deployment settings.
