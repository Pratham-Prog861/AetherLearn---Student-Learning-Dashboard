import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { FALLBACK_COURSES } from '@/lib/constants';

// Force dynamic rendering since we are using cookies under server-side client
export const dynamic = 'force-dynamic';

export default async function Page() {
  let courses = [];
  let isDemoMode = false;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('title', { ascending: true });

    if (error) {
      // Gracefully fall back to local mock data if tables don't exist
      console.warn('Supabase courses fetch error (entering demo mode):', error.message);
      courses = FALLBACK_COURSES;
      isDemoMode = true;
    } else if (!data || data.length === 0) {
      // Fallback if table is empty
      courses = FALLBACK_COURSES;
      isDemoMode = true;
    } else {
      courses = data;
    }
  } catch (e) {
    console.error('Unhandled database exception (entering demo mode):', e);
    courses = FALLBACK_COURSES;
    isDemoMode = true;
  }

  return <DashboardShell courses={courses} isDemoMode={isDemoMode} />;
}
