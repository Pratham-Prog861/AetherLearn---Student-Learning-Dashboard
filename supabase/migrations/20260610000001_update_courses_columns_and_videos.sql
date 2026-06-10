-- Alter table to add missing columns if they don't exist
do $$
begin
  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'courses' and column_name = 'category') then
    alter table public.courses add column category text;
  end if;

  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'courses' and column_name = 'description') then
    alter table public.courses add column description text;
  end if;

  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'courses' and column_name = 'duration') then
    alter table public.courses add column duration text;
  end if;

  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'courses' and column_name = 'lessons_count') then
    alter table public.courses add column lessons_count integer default 0;
  end if;

  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'courses' and column_name = 'video_url') then
    alter table public.courses add column video_url text;
  end if;

  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'courses' and column_name = 'lessons') then
    alter table public.courses add column lessons jsonb default '[]'::jsonb;
  end if;
end $$;

-- Update the existing courses with rich metadata and working public video URLs (Video.js and W3C/W3Schools sample CDNs)
-- 1. Advanced Next.js 16 & React 19
update public.courses
set 
  category = 'Frontend',
  description = 'Master Next.js 16 App Router. Understand Server Components architecture, deep dive into Turbopack compilation, React 19 hooks, dynamic partial pre-rendering (PPR), advanced caching mechanisms, and optimal SEO configs.',
  duration = '12h 45m',
  lessons_count = 12,
  video_url = 'https://vjs.zencdn.net/v/oceans.mp4',
  lessons = '[
    {"title": "Intro to React 19 and Next.js 16 App Router", "duration": "22:15", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Server Components vs. Client Components", "duration": "34:40", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Designing Dynamic Nested Layouts", "duration": "18:10", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Streaming with Suspense & loading.tsx", "duration": "28:55", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Server Actions and Progressive Enhancement", "duration": "31:20", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Understanding Next.js Caching and ISR", "duration": "25:40", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Advanced Parallel and Intercepting Routes", "duration": "29:15", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Optimizing Metadata and Dynamic OpenGraph Images", "duration": "19:50", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Turbopack and Development Build Optimizations", "duration": "15:10", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "React 19 Action Hooks: useActionState & useFormStatus", "duration": "27:30", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "React 19 Optimistic UI Updates with useOptimistic", "duration": "24:45", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Production Testing and Deploying to Vercel Edge", "duration": "38:10", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"}
  ]'::jsonb
where title = 'Advanced Next.js 16 & React 19' or title = 'Advanced Next.js 16 and React 19';

-- 2. PostgreSQL Mastery & Database Design
update public.courses
set 
  category = 'Database',
  description = 'A developer-focused guide to PostgreSQL. Build efficient schemas, optimize query plans, establish compound indexing strategies, set up Row Level Security (RLS) policies, and leverage Supabase integrations.',
  duration = '9h 30m',
  lessons_count = 9,
  video_url = 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
  lessons = '[
    {"title": "PostgreSQL Architecture & Storage Engines", "duration": "25:10", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Designing Normal Forms & Relational Schemas", "duration": "29:45", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Indexes Deep Dive: B-Tree, GIST, and GIN", "duration": "35:20", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Analyzing Query Plans using EXPLAIN ANALYZE", "duration": "41:15", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Database Security: Row Level Security (RLS) in Practice", "duration": "30:05", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Handling Concurrent Operations and Locking", "duration": "27:50", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Optimizing Supabase REST vs RPC Database APIs", "duration": "22:30", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Designing Schema Migrations with Supabase CLI", "duration": "34:10", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"},
    {"title": "Caching Queries with Redis vs. Postgres Views", "duration": "26:15", "video_url": "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"}
  ]'::jsonb
where title = 'PostgreSQL Mastery & Database Design' or title = 'PostgreSQL Mastery and Database Design';

-- 3. Interactive Micro-animations & Motion
update public.courses
set 
  category = 'Design Engineering',
  description = 'Learn the principles of Design Engineering. Implement fluid micro-interactions, layout morphing using layoutId, spring physics, drag gestures, path drawing, and high-performance WebGL overlays.',
  duration = '6h 15m',
  lessons_count = 8,
  video_url = 'https://www.w3schools.com/html/mov_bbb.mp4',
  lessons = '[
    {"title": "Principles of Modern Motion Design", "duration": "18:40", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "CSS Animations vs. JS Physics Libraries", "duration": "22:15", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "Framer Motion Spring Dynamics: Stiffness and Damping", "duration": "31:50", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "Layout Transitions using layoutId and AnimatePresence", "duration": "28:10", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "Building Interactive Gestures (Drag, Hover, Pan)", "duration": "25:35", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "Orchestrating Entry Sequences with Staggered Children", "duration": "19:20", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "SVG Animation: Path Lengths and Draw Effects", "duration": "21:40", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"},
    {"title": "Performance Optimization: GPU Acceleration and CSS Will-Change", "duration": "26:50", "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"}
  ]'::jsonb
where title = 'Interactive Micro-animations & Motion' or title = 'Interactive Micro-animations and Motion';

-- 4. System Architecture & Scaling API Routes
update public.courses
set 
  category = 'Architecture',
  description = 'Build enterprise-scale APIs. Explore distributed system design, API gateways, global rate limiting, redis caching layer architectures, and edge routing deployments.',
  duration = '14h 20m',
  lessons_count = 10,
  video_url = 'https://media.w3.org/2010/05/bunny/trailer.mp4',
  lessons = '[
    {"title": "Monoliths to Microservices Architecture", "duration": "34:10", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Designing RESTful and GraphQL Schemas", "duration": "28:50", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Caching Architectures: CDN vs Redis Layers", "duration": "40:15", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Implementing JWT Authorization & Session Revocation", "duration": "32:40", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Rate Limiting Algorithms: Token Bucket & Sliding Window", "duration": "25:15", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Scaling Next.js API Routes in Serverless Environments", "duration": "29:30", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Connecting to DB Pools: Serverless Connection Overhead", "duration": "33:10", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Real-time WebSockets & Event Queues", "duration": "38:50", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Load Balancing & Global Edge Failovers", "duration": "27:20", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"},
    {"title": "Monitoring & Logs: OpenTelemetry and Grafana Integrations", "duration": "31:40", "video_url": "https://media.w3.org/2010/05/bunny/trailer.mp4"}
  ]'::jsonb
where title = 'System Architecture & Scaling API Routes' or title = 'System Architecture and Scaling API Routes';

-- 5. AI Core Engineering & Vector Embeddings
update public.courses
set 
  category = 'Artificial Intelligence',
  description = 'Integrate artificial intelligence models. Create vector embeddings, set up vector databases (pgvector), master prompt caching, build semantic search engines, and implement multi-agentic workflows.',
  duration = '10h 10m',
  lessons_count = 9,
  video_url = 'https://www.w3schools.com/html/movie.mp4',
  lessons = '[
    {"title": "Introduction to LLMs & Tokenization", "duration": "21:40", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Understanding Text Embeddings and High-Dimensional Space", "duration": "27:50", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Setting up pgvector in Supabase Database", "duration": "34:15", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Chunking Strategies: Recursive Text Splitters vs Semantic Chunking", "duration": "29:30", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Retrieval Augmented Generation (RAG) Architectures", "duration": "38:10", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Prompt Engineering & Prompt Caching Optimization", "duration": "23:45", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Implementing Semantic Search with cosine similarity", "duration": "31:20", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Designing Multi-Agentic Workflows with LangGraph", "duration": "44:50", "video_url": "https://www.w3schools.com/html/movie.mp4"},
    {"title": "Evaluating LLM Output with Ragas & CI/CD Pipelines", "duration": "35:10", "video_url": "https://www.w3schools.com/html/movie.mp4"}
  ]'::jsonb
where title = 'AI Core Engineering & Vector Embeddings' or title = 'AI Core Engineering and Vector Embeddings';

-- 6. Edge Runtime, Serverless & Deployments
update public.courses
set 
  category = 'Cloud Infrastructure',
  description = 'Deploy lightning-fast applications globally. Explore Vercel and Cloudflare Edge runtimes, serverless compute models, globally distributed key-value stores, and cold-start mitigations.',
  duration = '8h 05m',
  lessons_count = 8,
  video_url = 'https://vjs.zencdn.net/v/oceans.mp4',
  lessons = '[
    {"title": "Introduction to the Vercel & Cloudflare Edge Runtimes", "duration": "24:15", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Node.js vs. V8 Edge Runtime Compatibility", "duration": "28:40", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Mitigating Cold Starts in Serverless Operations", "duration": "19:55", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Distributed Key-Value Stores: Upstash Redis & Cloudflare KV", "duration": "31:20", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Edge Middleware: Geolocation, Redirection, & Auth Checks", "duration": "22:10", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Deploying Static Assets & Serverless Functions Globals", "duration": "26:45", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "GitOps Pipelines & Automated Preview Deployments", "duration": "23:50", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"},
    {"title": "Monitoring Edge Performance: Core Web Vitals Tracking", "duration": "30:10", "video_url": "https://vjs.zencdn.net/v/oceans.mp4"}
  ]'::jsonb
where title = 'Edge Runtime, Serverless & Deployments' or title = 'Edge Runtime, Serverless and Deployments';
