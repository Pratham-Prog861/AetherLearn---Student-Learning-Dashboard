-- Create courses table with rich details
create table if not exists public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null,
  category text not null,
  description text not null,
  duration text not null,
  lessons_count integer not null default 0,
  video_url text not null,
  lessons jsonb not null default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.courses enable row level security;

-- Create policy to allow public read access
create policy "Allow public read access" on public.courses
  for select to anon, authenticated using (true);

-- Seed detailed course catalog
insert into public.courses (title, progress, icon_name, category, description, duration, lessons_count, video_url, lessons) values
  (
    'Advanced Next.js 16 & React 19', 
    78, 
    'Code', 
    'Frontend',
    'Master Next.js 16 App Router. Understand Server Components architecture, deep dive into Turbopack compilation, React 19 hooks, dynamic partial pre-rendering (PPR), advanced caching mechanisms, and optimal SEO configs.',
    '12h 45m',
    12,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    '[
      {"title": "Intro to React 19 and Next.js 16 App Router", "duration": "22:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Server Components vs. Client Components", "duration": "34:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Designing Dynamic Nested Layouts", "duration": "18:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "Streaming with Suspense & loading.tsx", "duration": "28:55", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Server Actions and Progressive Enhancement", "duration": "31:20", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Understanding Next.js Caching and ISR", "duration": "25:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Advanced Parallel and Intercepting Routes", "duration": "29:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Optimizing Metadata and Dynamic OpenGraph Images", "duration": "19:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Turbopack and Development Build Optimizations", "duration": "15:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "React 19 Action Hooks: useActionState & useFormStatus", "duration": "27:30", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "React 19 Optimistic UI Updates with useOptimistic", "duration": "24:45", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Production Testing and Deploying to Vercel Edge", "duration": "38:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"}
    ]'::jsonb
  ),
  (
    'PostgreSQL Mastery & Database Design',
    45,
    'Database',
    'Database',
    'A developer-focused guide to PostgreSQL. Build efficient schemas, optimize query plans, establish compound indexing strategies, set up Row Level Security (RLS) policies, and leverage Supabase integrations.',
    '9h 30m',
    9,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    '[
      {"title": "PostgreSQL Architecture & Storage Engines", "duration": "25:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Designing Normal Forms & Relational Schemas", "duration": "29:45", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "Indexes Deep Dive: B-Tree, GIST, and GIN", "duration": "35:20", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Analyzing Query Plans using EXPLAIN ANALYZE", "duration": "41:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Database Security: Row Level Security (RLS) in Practice", "duration": "30:05", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Handling Concurrent Operations and Locking", "duration": "27:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Optimizing Supabase REST vs RPC Database APIs", "duration": "22:30", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Designing Schema Migrations with Supabase CLI", "duration": "34:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "Caching Queries with Redis vs. Postgres Views", "duration": "26:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"}
    ]'::jsonb
  ),
  (
    'Interactive Micro-animations & Motion',
    92,
    'Sparkles',
    'Design Engineering',
    'Learn the principles of Design Engineering. Implement fluid micro-interactions, layout morphing using layoutId, spring physics, drag gestures, path drawing, and high-performance WebGL overlays.',
    '6h 15m',
    8,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    '[
      {"title": "Principles of Modern Motion Design", "duration": "18:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "CSS Animations vs. JS Physics Libraries", "duration": "22:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Framer Motion Spring Dynamics: Stiffness and Damping", "duration": "31:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Layout Transitions using layoutId and AnimatePresence", "duration": "28:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Building Interactive Gestures (Drag, Hover, Pan)", "duration": "25:35", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Orchestrating Entry Sequences with Staggered Children", "duration": "19:20", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "SVG Animation: Path Lengths and Draw Effects", "duration": "21:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Performance Optimization: GPU Acceleration and CSS Will-Change", "duration": "26:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"}
    ]'::jsonb
  ),
  (
    'System Architecture & Scaling API Routes',
    20,
    'Globe',
    'Architecture',
    'Build enterprise-scale APIs. Explore distributed system design, API gateways, global rate limiting, redis caching layer architectures, and edge routing deployments.',
    '14h 20m',
    10,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    '[
      {"title": "Monoliths to Microservices Architecture", "duration": "34:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Designing RESTful and GraphQL Schemas", "duration": "28:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Caching Architectures: CDN vs Redis Layers", duration: "40:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Implementing JWT Authorization & Session Revocation", "duration": "32:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Rate Limiting Algorithms: Token Bucket & Sliding Window", "duration": "25:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Scaling Next.js API Routes in Serverless Environments", "duration": "29:30", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "Connecting to DB Pools: Serverless Connection Overhead", "duration": "33:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Real-time WebSockets & Event Queues", "duration": "38:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Load Balancing & Global Edge Failovers", "duration": "27:20", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Monitoring & Logs: OpenTelemetry and Grafana Integrations", "duration": "31:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"}
    ]'::jsonb
  ),
  (
    'AI Core Engineering & Vector Embeddings',
    60,
    'Brain',
    'Artificial Intelligence',
    'Integrate artificial intelligence models. Create vector embeddings, set up vector databases (pgvector), master prompt caching, build semantic search engines, and implement multi-agentic workflows.',
    '10h 10m',
    9,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    '[
      {"title": "Introduction to LLMs & Tokenization", "duration": "21:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Understanding Text Embeddings and High-Dimensional Space", "duration": "27:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Setting up pgvector in Supabase Database", "duration": "34:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Chunking Strategies: Recursive Text Splitters vs Semantic Chunking", "duration": "29:30", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Retrieval Augmented Generation (RAG) Architectures", "duration": "38:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "Prompt Engineering & Prompt Caching Optimization", "duration": "23:45", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Implementing Semantic Search with cosine similarity", "duration": "31:20", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "Designing Multi-Agentic Workflows with LangGraph", "duration": "44:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Evaluating LLM Output with Ragas & CI/CD Pipelines", "duration": "35:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"}
    ]'::jsonb
  ),
  (
    'Edge Runtime, Serverless & Deployments',
    12,
    'Rocket',
    'Cloud Infrastructure',
    'Deploy lightning-fast applications globally. Explore Vercel and Cloudflare Edge runtimes, serverless compute models, globally distributed key-value stores, and cold-start mitigations.',
    '8h 05m',
    8,
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    '[
      {"title": "Introduction to the Vercel & Cloudflare Edge Runtimes", "duration": "24:15", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Node.js vs. V8 Edge Runtime Compatibility", "duration": "28:40", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"},
      {"title": "Mitigating Cold Starts in Serverless Operations", "duration": "19:55", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"},
      {"title": "Distributed Key-Value Stores: Upstash Redis & Cloudflare KV", "duration": "31:20", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"},
      {"title": "Edge Middleware: Geolocation, Redirection, & Auth Checks", "duration": "22:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"},
      {"title": "Deploying Static Assets & Serverless Functions Globals", "duration": "26:45", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"},
      {"title": "GitOps Pipelines & Automated Preview Deployments", "duration": "23:50", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"},
      {"title": "Monitoring Edge Performance: Core Web Vitals Tracking", "duration": "30:10", "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"}
    ]'::jsonb
  );
