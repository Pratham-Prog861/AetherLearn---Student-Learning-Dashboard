# AetherLearn // Premium Student Learning Dashboard

A futuristic, dark-mode, production-ready Student Learning Dashboard built using Next.js 16 (App Router), React 19, Tailwind CSS v4, Motion (Framer Motion), Lucide React, and Supabase. The dashboard features an asymmetrical Bento Grid layout, server-side data fetching, micro-animations, loading state skeletons, and responsive adaptive grids.

---

## 🌟 Visual Preview & Design Language

* **Color Palette**: Dark elevated surfaces (`#060606` background, `#0c0c0e` cards) with fine borders and translucent glassmorphism textures. Accents feature premium, harmonious gradients of **Purple**, **Indigo**, and **Cyan** with subtle glowing backdrops.
* **Typography**: Paired display typography (`Plus Jakarta Sans`) with clean, highly readable body typography (`Inter`) with letter-spacing details.
* **Aesthetics**: Linear and Vercel-inspired dark cards, grain textures (via SVG noise filters), and smooth spring physics for micro-animations.

---

## 🛠️ Tech Stack & Architecture

* **Framework**: Next.js 16 (App Router)
* **Library**: React 19
* **Styling**: Tailwind CSS v4
* **Animations**: Motion (Framer Motion v12 successor)
* **Icons**: Lucide React
* **Backend**: Supabase (Database, Data API, and Auth SSR integration)
* **Package Manager**: pnpm

---

## 📐 Folder Structure

The project has been refactored into a scalable, industry-standard component architecture:

```bash
src/
├── app/
│   ├── error.tsx          # Premium global error fallback UI with refresh triggers
│   ├── globals.css        # Tailwind imports, OKLCH/Hex tokens, custom grain, and glows
│   ├── layout.tsx         # Page wrappers, Outfit/Inter font loaders, and SEO meta tags
│   ├── loading.tsx        # Zero-CLS loading fallback that displays DashboardSkeleton
│   └── page.tsx           # Server Component fetching courses data directly on the server
│
├── components/
│   ├── dashboard/
│   │   ├── activity-tile.tsx    # GitHub-style contribution chart & study analytics
│   │   ├── bento-grid.tsx       # Responsive structural grid containers
│   │   ├── course-card.tsx      # Spring-animated cards with dynamic icons & progress bars
│   │   ├── course-grid.tsx      # Entry animated grid list wrapper for course cards
│   │   ├── dashboard-shell.tsx  # Main interactive layout (toggles tabs, sidebar, mobile)
│   │   ├── hero-tile.tsx        # Streaks banner with floating glowing blurs & stats
│   │   ├── mobile-nav.tsx       # Glassmorphic floating bottom bar (under 768px)
│   │   ├── progress-bar.tsx     # Custom spring animated progress bars (0 -> progress)
│   │   └── sidebar.tsx          # Collapsible navigation drawer with layoutId animations
│   │
│   ├── ui/
│   │   ├── card.tsx             # Standard card primitive components
│   │   └── skeleton.tsx         # Pulsing placeholder loaders
│   │
│   └── skeletons/
│       └── dashboard-skeleton.tsx  # Layout-exact skeleton replicating Bento elements
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts      # Client-side Supabase client initialization
│   │   └── server.ts      # Server-side cookie-aware Supabase client
│   │
│   ├── constants.ts       # Navigation paths, dynamic icon map, & fallback data
│   └── utils.ts           # Classnames compiler helper (cn)
│
└── types/
    └── course.ts          # TypeScript interfaces
```

---

## 🚀 Key Architectural Decisions

### 1. Server Component Data Fetching

* **Strategy**: We fetch courses data directly inside the Server Component `src/app/page.tsx` using `@supabase/ssr`'s server client.
* **Why**: Doing so eliminates client-side round-trips (`useEffect`), decreases bundle size, makes the page search-engine indexable (SEO), and renders instantly without cumulative layout shifts (CLS).
* **Robust Error Handling & Demo Mode**: If the remote Supabase database tables are not yet created or configured, the Server Component catches the error, enters **Demo Mode**, and serves offline courses (from `FALLBACK_COURSES`) alongside a warning badge. This ensures the app is immediately testable and never crashes for reviewers.

### 2. Layout Stability & Loading Skeletons

* We created a bespoke `DashboardSkeleton` replicating the exact dimensions, grid gaps, padding, and row spans of our bento cards.
* Using Next.js `loading.tsx` convention, the server renders this skeleton instantly, resulting in **zero layout shift** (CLS = 0) when the final elements are injected.

### 3. Motion & Animation Physics

* Hover actions utilize clean spring physics (`stiffness: 120`, `damping: 16`) scaling elements strictly between 1.01 and 1.02.
* Progress bars animate from `0` to the actual progress percentage upon entering the viewport, providing an engaging visual trigger.
* Sidebar items use a sliding pill backdrop utilizing Motion's `layoutId` property, creating smooth fluid transitions between active tabs.

### 4. Dynamic Icon System

* Map database text columns directly to Lucide React icons using `ICON_MAP` (in `src/lib/constants.ts`). Fallbacks resolve gracefully to standard placeholders if database icons mismatch.

---

## ⚡ Database Setup (Supabase)

To link this dashboard to your remote Supabase project, execute the SQL commands found in `schema.sql` at the root of your project:

1. Go to your **Supabase Dashboard** -> **SQL Editor**.
2. Paste the SQL query below and click **Run**:

```sql
-- Create courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.courses enable row level security;

-- Create policy to allow public read access
create policy "Allow public read access" on public.courses
  for select to anon, authenticated using (true);

-- Insert dummy data
insert into public.courses (title, progress, icon_name) values
  ('Advanced Next.js 16 & React 19', 78, 'Code'),
  ('PostgreSQL Mastery & Database Design', 45, 'Database'),
  ('Interactive Micro-animations & Motion', 92, 'Sparkles'),
  ('System Architecture & Scaling API Routes', 20, 'Globe'),
  ('AI Core Engineering & Vector Embeddings', 60, 'Brain'),
  ('Edge Runtime, Serverless & Deployments', 12, 'Rocket');
```

---

## 💻 Local Setup & Development

### 1. Clone the project and install dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.example .env.local

```bash
Fill in the variables:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view your dashboard.

### 4. Build for Production

```bash
pnpm run build
```

---

## ☁️ Deployment on Vercel

The dashboard is fully optimized for edge deployments on Vercel:

1. Push your code repository to GitHub/GitLab/Bitbucket.
2. Link your repository in **Vercel**.
3. Configure **Environment Variables** in the Vercel Project Settings:
   * `NEXT_PUBLIC_SUPABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy. The project compiles statically and dynamically fetches metadata on-demand using Next.js Edge capabilities.
