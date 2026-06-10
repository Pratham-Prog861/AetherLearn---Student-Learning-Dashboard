"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Course } from '@/types/course';
import { getCourseSlug, COURSE_DETAILS_CATALOG } from '@/lib/constants';
import { ProgressBar } from './progress-bar';
import { Star, Clock } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  index: number;
}

// Category cohesive style tokens
const categoryThemes: Record<string, {
  borderHover: string;
  badge: string;
  glow: string;
  progressColor: string;
}> = {
  'Frontend': {
    borderHover: 'group-hover:border-purple-500/40',
    badge: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(168,85,247,0.06)]',
    progressColor: 'bg-gradient-to-r from-purple-500 to-indigo-500'
  },
  'Database': {
    borderHover: 'group-hover:border-blue-500/40',
    badge: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(59,130,246,0.06)]',
    progressColor: 'bg-gradient-to-r from-blue-500 to-cyan-500'
  },
  'Design Engineering': {
    borderHover: 'group-hover:border-pink-500/40',
    badge: 'bg-pink-500/10 border-pink-500/20 text-pink-400',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(236,72,153,0.06)]',
    progressColor: 'bg-gradient-to-r from-pink-500 to-rose-500'
  },
  'Architecture': {
    borderHover: 'group-hover:border-orange-500/40',
    badge: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(249,115,22,0.06)]',
    progressColor: 'bg-gradient-to-r from-orange-500 to-amber-500'
  },
  'Artificial Intelligence': {
    borderHover: 'group-hover:border-violet-500/40',
    badge: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(139,92,246,0.06)]',
    progressColor: 'bg-gradient-to-r from-violet-500 to-fuchsia-500'
  },
  'Cloud Infrastructure': {
    borderHover: 'group-hover:border-emerald-500/40',
    badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    glow: 'group-hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)]',
    progressColor: 'bg-gradient-to-r from-emerald-500 to-teal-500'
  }
};

// Course high-fidelity preview images (Unsplash)
const courseThumbnails: Record<string, string> = {
  'advanced-next-js-16-react-19': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80', // Laptop code
  'postgresql-mastery-database-design': 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80', // Servers
  'interactive-micro-animations-motion': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80', // Abstract mesh
  'system-architecture-scaling-api-routes': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80', // Network
  'ai-core-engineering-vector-embeddings': 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80', // AI Chip
  'edge-runtime-serverless-deployments': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80'  // Edge server
};

export function CourseCard({ course, index }: CourseCardProps) {
  // Generate slug to overlay content details
  const slug = getCourseSlug(course.title);
  const details = COURSE_DETAILS_CATALOG[slug] || {};
  
  const category = course.category || details.category || 'Technical';
  const duration = course.duration || details.duration || '8h 00m';
  const lessonsCount = course.lessons_count || details.lessons_count || 8;

  // Resolve matching theme token based on Category
  const theme = categoryThemes[category] || categoryThemes['Frontend'];

  // Match corresponding high-res image, fallback to general code graphic
  const thumbnailUrl = courseThumbnails[slug] || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80';

  // Realistic rating details (inspired by Ed Donner course)
  const ratingScore = (4.7 + (index % 3) * 0.1).toFixed(1);
  const ratingsCount = 1240 + (index * 435);
  const isBestseller = index % 3 === 0;

  return (
    <Link href={`/course/${slug}`} className="block h-full outline-none pb-5">
      <motion.article
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ 
          scale: 1.018,
          y: -4
        }}
        transition={{ 
          type: "spring", 
          stiffness: 160, 
          damping: 18,
          delay: index * 0.05
        }}
        className={cn(
          "relative h-full rounded-[16px] border border-zinc-850 bg-[#0c0c0e]/95 overflow-hidden transition-all duration-350 group select-none cursor-pointer flex flex-col justify-between shadow-lg",
          theme.borderHover,
          theme.glow
        )}
      >
        {/* Course Banner Image Area */}
        <div className="h-40 w-full relative bg-zinc-950 overflow-hidden border-b border-zinc-900">
          <img 
            src={thumbnailUrl} 
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-105"
            loading="lazy"
          />
          {/* Subtle gradient overlay to darken image bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

          {/* Category Pill Tag Overlay on Image */}
          <div className="absolute top-3 right-3">
            <span className={cn(
              "inline-flex items-center px-2.5 py-0.5 rounded-full border text-[9px] font-bold tracking-wide uppercase transition-colors duration-300 backdrop-blur-md bg-black/60",
              theme.badge.replace('bg-purple-500/10 ', '') // remove low opacity bg to use black blur bg
            )}>
              {category}
            </span>
          </div>
        </div>

        {/* Content Description Area */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          
          {/* Title and Instructor (Title First) */}
          <div className="flex flex-col gap-1">
            <h3 className="font-bold text-sm md:text-[15px] text-zinc-100 tracking-tight leading-snug group-hover:text-white transition-colors duration-200 line-clamp-2">
              {course.title}
            </h3>
            <span className="text-[11px] text-zinc-500 font-semibold mt-0.5">
              Pratham Patel
            </span>
          </div>

          {/* Ratings & Star System */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
            <span className="text-amber-400 font-extrabold">{ratingScore}</span>
            <div className="flex items-center text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={cn(
                    "size-3 fill-current",
                    i < Math.floor(parseFloat(ratingScore)) ? "text-amber-500" : "text-zinc-800"
                  )} 
                />
              ))}
            </div>
            <span className="text-zinc-500 text-[10px] font-medium">({ratingsCount.toLocaleString()})</span>
          </div>

          {/* Badges / Bestseller Tag Row */}
          <div className="flex items-center gap-2">
            {isBestseller && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[9px] font-extrabold uppercase tracking-wide">
                Bestseller
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
              <Clock className="size-3 text-zinc-500" />
              {duration}
            </span>
            <span className="size-1 rounded-full bg-zinc-800" />
            <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">{lessonsCount} lessons</span>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full mt-1 border-t border-zinc-900/60 pt-3.5">
            <ProgressBar 
              value={course.progress} 
              colorClassName={theme.progressColor} 
              className="text-[10px]" 
            />
          </div>

        </div>
      </motion.article>
    </Link>
  );
}
