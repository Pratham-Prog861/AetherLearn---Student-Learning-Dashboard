import React from 'react';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCourseSlug, COURSE_DETAILS_CATALOG, FALLBACK_COURSES } from '@/lib/constants';
import { Course } from '@/types/course';
import { CourseDetailClient } from './course-detail-client';

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CoursePageProps) {
  const { slug } = await params;
  
  // Find course details
  const details = COURSE_DETAILS_CATALOG[slug];
  const fallback = FALLBACK_COURSES.find(c => getCourseSlug(c.title) === slug);
  const title = details?.title || fallback?.title || 'Course Details';

  return {
    title: `${title} // AetherLearn`,
    description: details?.description || 'Learn advanced technical curriculum with interactive video walkthroughs.',
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;

  let dbCourse: Course | undefined;

  try {
    const supabase = await createClient();
    const { data } = await supabase.from('courses').select('*');
    if (data) {
      dbCourse = data.find(c => getCourseSlug(c.title) === slug);
    }
  } catch (e) {
    console.warn('Database error while fetching detail page course (entering demo mode)', e);
  }

  // Fallback to static catalog if DB is empty/mismatched
  const fallbackCourse = FALLBACK_COURSES.find(c => getCourseSlug(c.title) === slug);
  const courseData = dbCourse || fallbackCourse;

  if (!courseData) {
    notFound();
  }

  const details = COURSE_DETAILS_CATALOG[slug] || {};
  
  const fullCourse: Course = {
    ...courseData,
    category: courseData.category || details.category || 'Technical',
    description: courseData.description || details.description || 'No description available.',
    duration: courseData.duration || details.duration || '8h 00m',
    lessons_count: courseData.lessons_count || details.lessons_count || courseData.lessons?.length || details.lessons?.length || 8,
    video_url: courseData.video_url || details.video_url || 'https://vjs.zencdn.net/v/oceans.mp4',
    lessons: courseData.lessons && courseData.lessons.length > 0 
      ? courseData.lessons 
      : (details.lessons || [
          { title: 'Introduction & Setup', duration: '12:15', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Core Concepts Breakdown', duration: '24:30', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Project Execution', duration: '35:10', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Debugging & Diagnostics', duration: '20:45', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Optimization & Scaling', duration: '18:30', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Security Best Practices', duration: '22:15', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Deployment & Continuous Integration', duration: '15:40', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
          { title: 'Summary & Next Steps', duration: '08:50', video_url: 'https://vjs.zencdn.net/v/oceans.mp4' },
        ])
  };

  return <CourseDetailClient course={fullCourse} />;
}
