import { Course, SidebarItem, ActivityDay } from '@/types/course';
import { 
  Code, 
  Database, 
  Globe, 
  Brain, 
  BookOpen, 
  Rocket, 
  Sparkles,
  LayoutDashboard,
  GraduationCap,
  BarChart3,
  Settings,
  LucideIcon
} from 'lucide-react';

// Sidebar Items
export const SIDEBAR_ITEMS: SidebarItem[] = [
  { label: 'Dashboard', href: '#dashboard', iconName: 'LayoutDashboard' },
  { label: 'Courses', href: '#courses', iconName: 'GraduationCap' },
  { label: 'Analytics', href: '#analytics', iconName: 'BarChart3' },
  { label: 'Settings', href: '#settings', iconName: 'Settings' }
];

// Map Icon name to Lucide Icon component
export const ICON_MAP: Record<string, LucideIcon> = {
  Code: Code,
  Database: Database,
  Globe: Globe,
  Brain: Brain,
  BookOpen: BookOpen,
  Rocket: Rocket,
  Sparkles: Sparkles,
  LayoutDashboard: LayoutDashboard,
  GraduationCap: GraduationCap,
  BarChart3: BarChart3,
  Settings: Settings
};

// Slugification utility
export function getCourseSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Rich Course Catalog Details
export const COURSE_DETAILS_CATALOG: Record<string, Partial<Course>> = {
  'advanced-next-js-16-react-19': {
    category: 'Frontend',
    duration: '12h 45m',
    lessons_count: 12,
    video_url: 'https://vjs.zencdn.net/v/oceans.mp4',
    description: 'Master Next.js 16 App Router. Understand Server Components architecture, deep dive into Turbopack compilation, React 19 hooks, dynamic partial pre-rendering (PPR), advanced caching mechanisms, and optimal SEO configs.',
    lessons: [
      { title: 'Intro to React 19 and Next.js 16 App Router', duration: '22:15', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Server Components vs. Client Components', duration: '34:40', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Designing Dynamic Nested Layouts', duration: '18:10', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Streaming with Suspense & loading.tsx', duration: '28:55', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Server Actions and Progressive Enhancement', duration: '31:20', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Understanding Next.js Caching and ISR', duration: '25:40', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Advanced Parallel and Intercepting Routes', duration: '29:15', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Optimizing Metadata and Dynamic OpenGraph Images', duration: '19:50', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Turbopack and Development Build Optimizations', duration: '15:10', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'React 19 Action Hooks: useActionState & useFormStatus', duration: '27:30', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'React 19 Optimistic UI Updates with useOptimistic', duration: '24:45', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Production Testing and Deploying to Vercel Edge', duration: '38:10', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
    ]
  },
  'postgresql-mastery-database-design': {
    category: 'Database',
    duration: '9h 30m',
    lessons_count: 9,
    video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    description: 'A developer-focused guide to PostgreSQL. Build efficient schemas, optimize query plans, establish compound indexing strategies, set up Row Level Security (RLS) policies, and leverage Supabase integrations.',
    lessons: [
      { title: 'PostgreSQL Architecture & Storage Engines', duration: '25:10', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Designing Normal Forms & Relational Schemas', duration: '29:45', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Indexes Deep Dive: B-Tree, GIST, and GIN', duration: '35:20', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Analyzing Query Plans using EXPLAIN ANALYZE', duration: '41:15', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Database Security: Row Level Security (RLS) in Practice', duration: '30:05', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Handling Concurrent Operations and Locking', duration: '27:50', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Optimizing Supabase REST vs RPC Database APIs', duration: '22:30', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Designing Schema Migrations with Supabase CLI', duration: '34:10', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
      { title: 'Caching Queries with Redis vs. Postgres Views', duration: '26:15', video_url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4' },
    ]
  },
  'interactive-micro-animations-motion': {
    category: 'Design Engineering',
    duration: '6h 15m',
    lessons_count: 8,
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Learn the principles of Design Engineering. Implement fluid micro-interactions, layout morphing using layoutId, spring physics, drag gestures, path drawing, and high-performance WebGL overlays.',
    lessons: [
      { title: 'Principles of Modern Motion Design', duration: '18:40', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'CSS Animations vs. JS Physics Libraries', duration: '22:15', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'Framer Motion Spring Dynamics: Stiffness and Damping', duration: '31:50', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'Layout Transitions using layoutId and AnimatePresence', duration: '28:10', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'Building Interactive Gestures (Drag, Hover, Pan)', duration: '25:35', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'Orchestrating Entry Sequences with Staggered Children', duration: '19:20', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'SVG Animation: Path Lengths and Draw Effects', duration: '21:40', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { title: 'Performance Optimization: GPU Acceleration and CSS Will-Change', duration: '26:50', video_url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    ]
  },
  'system-architecture-scaling-api-routes': {
    category: 'Architecture',
    duration: '14h 20m',
    lessons_count: 10,
    video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4',
    description: 'Build enterprise-scale APIs. Explore distributed system design, API gateways, global rate limiting, redis caching layer architectures, and edge routing deployments.',
    lessons: [
      { title: 'Monoliths to Microservices Architecture', duration: '34:10', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Designing RESTful and GraphQL Schemas', duration: '28:50', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Caching Architectures: CDN vs Redis Layers', duration: '40:15', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Implementing JWT Authorization & Session Revocation', duration: '32:40', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Rate Limiting Algorithms: Token Bucket & Sliding Window', duration: '25:15', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Scaling Next.js API Routes in Serverless Environments', duration: '29:30', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Connecting to DB Pools: Serverless Connection Overhead', duration: '33:10', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Real-time WebSockets & Event Queues', duration: '38:50', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Load Balancing & Global Edge Failovers', duration: '27:20', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
      { title: 'Monitoring & Logs: OpenTelemetry and Grafana Integrations', duration: '31:40', video_url: 'https://media.w3.org/2010/05/bunny/trailer.mp4' },
    ]
  },
  'ai-core-engineering-vector-embeddings': {
    category: 'Artificial Intelligence',
    duration: '10h 10m',
    lessons_count: 9,
    video_url: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Integrate artificial intelligence models. Create vector embeddings, set up vector databases (pgvector), master prompt caching, build semantic search engines, and implement multi-agentic workflows.',
    lessons: [
      { title: 'Introduction to LLMs & Tokenization', duration: '21:40', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Understanding Text Embeddings and High-Dimensional Space', duration: '27:50', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Setting up pgvector in Supabase Database', duration: '34:15', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Chunking Strategies: Recursive Text Splitters vs Semantic Chunking', duration: '29:30', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Retrieval Augmented Generation (RAG) Architectures', duration: '38:10', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Prompt Engineering & Prompt Caching Optimization', duration: '23:45', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Implementing Semantic Search with cosine similarity', duration: '31:20', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Designing Multi-Agentic Workflows with LangGraph', duration: '44:50', video_url: 'https://www.w3schools.com/html/movie.mp4' },
      { title: 'Evaluating LLM Output with Ragas & CI/CD Pipelines', duration: '35:10', video_url: 'https://www.w3schools.com/html/movie.mp4' },
    ]
  },
  'edge-runtime-serverless-deployments': {
    category: 'Cloud Infrastructure',
    duration: '8h 05m',
    lessons_count: 8,
    video_url: 'https://vjs.zencdn.net/v/oceans.mp4',
    description: 'Deploy lightning-fast applications globally. Explore Vercel and Cloudflare Edge runtimes, serverless compute models, globally distributed key-value stores, and cold-start mitigations.',
    lessons: [
      { title: 'Introduction to the Vercel & Cloudflare Edge Runtimes', duration: '24:15', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Node.js vs. V8 Edge Runtime Compatibility', duration: '28:40', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Mitigating Cold Starts in Serverless Operations', duration: '19:55', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Distributed Key-Value Stores: Upstash Redis & Cloudflare KV', duration: '31:20', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Edge Middleware: Geolocation, Redirection, & Auth Checks', duration: '22:10', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Deploying Static Assets & Serverless Functions Globals', duration: '26:45', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'GitOps Pipelines & Automated Preview Deployments', duration: '23:50', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
      { title: 'Monitoring Edge Performance: Core Web Vitals Tracking', duration: '30:10', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
    ]
  }
};

// Fallback courses for Demo Mode
export const FALLBACK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Next.js 16 & React 19',
    progress: 78,
    icon_name: 'Code',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'PostgreSQL Mastery & Database Design',
    progress: 45,
    icon_name: 'Database',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Interactive Micro-animations & Motion',
    progress: 92,
    icon_name: 'Sparkles',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    title: 'System Architecture & Scaling API Routes',
    progress: 20,
    icon_name: 'Globe',
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    title: 'AI Core Engineering & Vector Embeddings',
    progress: 60,
    icon_name: 'Brain',
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    title: 'Edge Runtime, Serverless & Deployments',
    progress: 12,
    icon_name: 'Rocket',
    created_at: new Date().toISOString()
  }
];

// Activity Map (GitHub-style mock data: 7 columns, 5 rows = 35 days)
export const generateActivityData = (): ActivityDay[] => {
  const intensities: (0 | 1 | 2 | 3 | 4)[] = [
    1, 2, 0, 4, 3, 2, 1,
    0, 3, 4, 1, 0, 2, 3,
    2, 1, 4, 3, 2, 4, 0,
    3, 2, 1, 0, 4, 2, 1,
    4, 3, 2, 4, 1, 3, 2
  ];
  
  const today = new Date();
  const data: ActivityDay[] = [];
  
  for (let i = 34; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      count: intensities[34 - i] * 2,
      intensity: intensities[34 - i]
    });
  }
  
  return data;
};
