# PAVAN INTERIORS

Premium, responsive interior-design website built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Three.js / React Three Fiber, Supabase and React Router.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Production checks:

```bash
npm run lint
npm run build
npm run preview
```

## Initial Configuration

The site is complete and runs without waiting for missing business information. Every value below is editable in `/admin` (Supabase required) — contact details, address, hours, map URL, studio copy, statistics, projects, reviews, services, property types, rate card and add-ons.

| Item | Current state |
| --- | --- |
| Business name | Pavan Interiors |
| Phone / WhatsApp / Email | Blank — to be added later |
| Address | Warangal, Telangana, India (temporary location) |
| Business hours | To be confirmed |
| Google Maps embed URL | Blank — to be added later |
| Years of experience | `—` — no unverified claim |
| Completed projects | Clearly labelled demo projects only |
| Happy clients | Demo content only — no invented verified numbers |
| Portfolio photographs | Licensed Pexels demo photographs (see credits below) |
| Testimonials | Clearly labelled sample reviews |
| Rate card / add-ons | Configurable sample prices; admin can update every value |
| Supabase | Integration and env template ready; no credentials are invented |
| Admin | Supabase Auth + RLS; setup instructions below |
| Deployment | Temporary Vercel URL; final domain set later via `VITE_SITE_URL` |

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_SITE_URL=http://localhost:5173
```

`VITE_SITE_URL` drives canonical URLs. Sitemap and robots files are generated at build time from `VITE_SITE_URL`, then Vercel's automatic `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`; no deployment URL is hardcoded. `VERCEL_URL` is provided by Vercel automatically — do not add it to `.env.local`.

Only public `anon` keys belong in the browser. Never put a service-role key in `VITE_*` variables. Do not commit `.env.local` (it is gitignored).

If Supabase is not configured, the site still runs with local demo content. Forms do not show fake success messages; they display a setup notice and do not save records.

## Supabase Setup

1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Run `supabase/seed.sql`.
4. Create an admin user in Supabase Auth.
5. Grant admin access to that user:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'admin@example.com'
on conflict (user_id) do nothing;
```

6. Sign in at `/admin/login`. Replace `admin@example.com` in step 5 with the real admin email.

### Admin security checklist

- Use a unique, strong password for the admin user and enable MFA in Supabase Auth.
- Only the row in `public.admins` grants dashboard access. The anon key is public by design; the UI guard is convenience, while Postgres RLS is the actual security boundary.
- Keep RLS enabled on every table. Admin policies call the `is_admin()` security-definer function; never replace them with permissive public write policies.
- Never place a Supabase service-role key in `.env.local` or any `VITE_*` variable. If a key is exposed, rotate it in Supabase immediately.
- Invite only trusted users, remove stale `public.admins` rows, and review bookings/enquiries regularly.
- Before launch, replace sample pricing, projects and reviews in `/admin` with verified business content.

The schema creates `admins`, `bookings`, `enquiries`, `estimates`, `projects`, `services`, `property_types`, `pricing`, `reviews` and `site_content`, enables RLS on all of them, and creates the public `project-images` storage bucket with admin-only upload/update/delete policies.

## Deploy

Vercel settings:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: same as `.env.local`
- SPA rewrite: rewrite `/*` to `/index.html`

Deploy to a temporary Vercel URL first. `sitemap.xml` and `robots.txt` are generated during `npm run build` from Vercel's automatic preview/production URL, so no placeholder domain is shipped. When the final domain is available, add it as `VITE_SITE_URL` in Vercel project settings and redeploy; canonical URLs, Open Graph URLs, sitemap and robots will all use it.

## Demo Photograph Licensing

All 41 files in `public/images/img-01.jpg` … `img-41.jpg` were downloaded from Pexels and resized to JPEG for this demo. They are used as sample interior-design photographs only and are not represented as Pavan Interiors projects. Usage is permitted by the [Pexels License](https://www.pexels.com/license/) (free commercial use, no attribution required). Credits are recorded below for provenance.

| File | Photographer | Pexels photo |
| --- | --- | --- |
| img-01.jpg | Sharath G. | [31737841](https://www.pexels.com/photo/modern-living-room-with-green-sofas-and-indoor-plants-31737841/) |
| img-02.jpg | shaza jocarlos | [39828938](https://www.pexels.com/photo/elegant-modern-living-room-interior-design-39828938/) |
| img-03.jpg | Kirti Phadke | [17947888](https://www.pexels.com/photo/a-modern-dining-room-design-17947888/) |
| img-04.jpg | Max Vakhtbovych | [6903157](https://www.pexels.com/photo/stylish-bedroom-with-unmade-bed-near-window-with-curtains/) |
| img-05.jpg | edithub pro | [18285942](https://www.pexels.com/photo/interior-of-a-luxurious-bedroom/) |
| img-06.jpg | HONG SON | [34574606](https://www.pexels.com/photo/elegant-bedroom-interior-with-blue-accents-and-natural-light/) |
| img-07.jpg | Tuấn Nguyễn | [39427964](https://www.pexels.com/photo/tranquil-balcony-view-in-da-nang-residence/) |
| img-08.jpg | Ron | [8527494](https://www.pexels.com/photo/contemporary-balcony-door/) |
| img-09.jpg | SOO CHUL PARK | [18108651](https://www.pexels.com/photo/interior-of-a-modern-living-room/) |
| img-10.jpg | Max Vakhtbovych | [6283973](https://www.pexels.com/photo/modern-furniture-in-spacious-living-room-and-kitchen/) |
| img-11.jpg | S3T Koncepts | [28853343](https://www.pexels.com/photo/modern-minimalist-bedroom-design-with-tv/) |
| img-12.jpg | Max Vakhtbovych | [6782479](https://www.pexels.com/photo/apartment-interior-with-bed-near-table-with-chair/) |
| img-13.jpg | zeynepshoots | [37859439](https://www.pexels.com/photo/luxurious-vintage-bathroom-interior-design/) |
| img-14.jpg | Hello Pipcke | [20259349](https://www.pexels.com/photo/a-modern-interior-design/) |
| img-15.jpg | SCENE DESIGN | [14615702](https://www.pexels.com/photo/wooden-dining-table-in-monochromatic-kitchen/) |
| img-16.jpg | Liuuu _61 | [34549311](https://www.pexels.com/photo/minimalist-interior-design-with-warm-lighting/) |
| img-17.jpg | Thang Nguyen | [37930117](https://www.pexels.com/photo/elegant-indoor-hanging-edison-bulb-lighting/) |
| img-18.jpg | Lisa Anna | [19836848](https://www.pexels.com/photo/opened-door-to-bathroom-in-apartment/) |
| img-19.jpg | shaza jocarlos | [39829559](https://www.pexels.com/photo/modern-bedroom-with-elegant-chandelier-and-wardrobe/) |
| img-20.jpg | Curtis Adams | [7168109](https://www.pexels.com/photo/pillows-on-bed-in-bedroom/) |
| img-21.jpg | shaza jocarlos | [39733041](https://www.pexels.com/photo/modern-spacious-walk-in-closet-design/) |
| img-22.jpg | Max Vakhtbovych | [7061395](https://www.pexels.com/photo/spacious-two-storey-house-with-comfortable-furniture/) |
| img-23.jpg | Essentia Media | [33685863](https://www.pexels.com/photo/elegant-modern-interior-with-marble-facade/) |
| img-24.jpg | The Ghazi | [32331030](https://www.pexels.com/photo/modern-minimalist-bedroom-wardrobe-design/) |
| img-25.jpg | Jonathan Borba | [30767888](https://www.pexels.com/photo/cozy-modern-bedroom-in-santa-teresa-brazil/) |
| img-26.jpg | Abdellah Benziane | [35482185](https://www.pexels.com/photo/modern-geometric-ceramic-vase-decor-in-warm-light/) |
| img-27.jpg | Pawan Bhandari | [40036172](https://www.pexels.com/photo/luxurious-timber-ceiling-living-room-interior/) |
| img-28.jpg | Ksu&Eli Studio | [8723253](https://www.pexels.com/photo/luxurious-classical-interior/) |
| img-29.jpg | Aleksandra Hryn | [34975226](https://www.pexels.com/photo/cozy-sunlit-room-with-potted-plant-and-curtains/) |
| img-30.jpg | Max Vakhtbovych | [6265942](https://www.pexels.com/photo/carved-wooden-table-with-lamp-at-workplace/) |
| img-31.jpg | shaza jocarlos | [39733066](https://www.pexels.com/photo/modern-twin-bedroom-with-sleek-design/) |
| img-32.jpg | Rana Matloob Hussain | [35189707](https://www.pexels.com/photo/modern-elegant-kitchen-interior-design-with-natural-lighting/) |
| img-33.jpg | Bilguun Gantumur | [38310837](https://www.pexels.com/photo/modern-minimalist-kitchen-with-marble-backsplash/) |
| img-34.jpg | The Ghazi | [33314763](https://www.pexels.com/photo/contemporary-minimalist-kitchen-interior-design/) |
| img-35.jpg | Ela De Pure | [33599113](https://www.pexels.com/photo/luxurious-modern-bathroom-with-marble-surfaces/) |
| img-36.jpg | Max Vakhtbovych | [6957081](https://www.pexels.com/photo/white-bathtub-and-sink-in-spacious-bathtub-at-home/) |
| img-37.jpg | Huy Phan | [30386993](https://www.pexels.com/photo/cozy-indoor-decor-with-balcony-plants/) |
| img-38.jpg | Daniel Lee | [34717358](https://www.pexels.com/photo/modern-elegant-dining-room-interior-design/) |
| img-39.jpg | Michael D Beckwith | [31488380](https://www.pexels.com/photo/lavish-interior-of-harewood-house-bedroom/) |
| img-40.jpg | shaza jocarlos | [39733048](https://www.pexels.com/photo/modern-home-office-with-elegant-bookshelves/) |
| img-41.jpg | Curtis Adams | [15062127](https://www.pexels.com/photo/modern-home-office-design/) |

## Routes

- `/` — homepage with hero slider, property explorer, featured designs, estimator preview, projects and testimonials
- `/about` — studio story and process
- `/services` — service catalogue
- `/designs` — filterable 12-category design library
- `/3d-studio` — interactive procedural 3D room customizer
- `/projects` and `/projects/:slug` — portfolio and project detail
- `/pricing` — configurable pricing and estimate form
- `/book` — appointment booking
- `/quote` — quotation enquiry
- `/contact` — contact form
- `/admin/login`, `/admin/denied`, `/admin` — protected admin area

## Final Report

### Implemented

- Complete responsive UI with a premium editorial theme, custom typography tokens, animations, reusable buttons/fields/surfaces and mobile navigation.
- Property explorer with 1/2/3/4 BHK, independent houses, villas, duplex and luxury-apartment categories.
- Twelve-category design library with licensed Pexels demo photographs in `public/images/img-01.jpg` through `public/images/img-41.jpg` (credits above).
- Real interactive 3D studio using React Three Fiber and Drei: orbit controls, perspective/top/front/side presets, room dimensions, wall/floor/accent/sofa colours, material and lighting controls, fullscreen, local saves, share links and PNG preview download.
- Functional budget calculator driven by editable Supabase pricing rows, with a transparent tier breakdown and optional estimate submission.
- Working booking, quotation, contact and review forms with client validation and Supabase submission; no fake confirmations.
- Supabase-backed admin dashboard with session auth, admin-role guard and CRUD managers for bookings, enquiries, estimates, projects, services, property types, pricing, reviews and site content, including image upload to Supabase Storage.
- SEO: per-page titles/descriptions, canonical and Open Graph URLs, JSON-LD, plus build-generated `robots.txt` and `sitemap.xml` that follow the temporary Vercel URL or the final `VITE_SITE_URL`.
- Demo honesty: contact details are blank/to be confirmed, the address is explicitly temporary, statistics are labelled `Demo`/`Sample`/`—`, sample projects/reviews/photos are marked as demo, and placeholder pricing is described as indicative.

### Verification

- `npm install` — completed with 252 packages audited and 0 vulnerabilities.
- `npm run lint` — passes with no errors or warnings.
- `npm run build` — passes TypeScript and Vite production build.
- Built CSS contains generated Tailwind utilities and custom theme tokens.
- `dist/sitemap.xml` and `dist/robots.txt` are emitted at build time using the deployment URL.
- All 41 demo images were validated as JPEG and are credited to their Pexels sources above.
- The only build advisory is Vite's chunk-size notice for the lazy-loaded 3D studio bundle, which is expected for Three.js.

### Files

- App/routing/theme: `src/App.tsx`, `src/index.css`, `index.html`, `vite.config.ts`, `eslint.config.js`, `package.json`
- Data/types/helpers: `src/lib/types.ts`, `src/lib/data.ts`, `src/lib/supabase.ts`, `src/lib/utils.ts`, `src/lib/seo.ts`
- Contexts: `src/context/AuthContext.tsx`, `src/context/DataContext.tsx`
- Shared components: `src/components/Layout.tsx`, `Navbar.tsx`, `Footer.tsx`, `WhatsAppButton.tsx`, `ui.tsx`, `HeroSlider.tsx`, `StatBar.tsx`, `PropertyExplorer.tsx`, `DesignGallery.tsx`, `BudgetCalculator.tsx`, `ProjectCard.tsx`, `Testimonials.tsx`, `Forms.tsx`
- 3D: `src/components/three/RoomScene.tsx`, `src/pages/Studio3D.tsx`
- Admin: `src/components/AdminGuard.tsx`, `src/components/admin/CrudManager.tsx`, `src/pages/AdminLogin.tsx`, `src/pages/AdminDenied.tsx`, `src/pages/AdminDashboard.tsx`
- Pages: `src/pages/Home.tsx`, `About.tsx`, `Services.tsx`, `Designs.tsx`, `Projects.tsx`, `ProjectDetail.tsx`, `Pricing.tsx`, `Book.tsx`, `Quote.tsx`, `Contact.tsx`, `NotFound.tsx`
- Backend/SEO assets: `supabase/schema.sql`, `supabase/seed.sql`, `.env.example`, `vite.config.ts` (build-time SEO files), `public/images/`

### Still Needed From The Business

- Real phone number, WhatsApp number, email, business hours, map embed URL and a permanent address (currently temporary in Warangal).
- Verified project counts, years of experience and client numbers, entered in admin site content.
- Real portfolio photographs, project descriptions and verified client testimonials.
- Final rate card and add-on prices (sample values are configurable now).
- Production Supabase credentials, a secured admin user with MFA and the final deployment domain.
