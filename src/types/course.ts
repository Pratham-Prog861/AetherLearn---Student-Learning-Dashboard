export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
  // Enhanced metadata fields
  category?: string;
  description?: string;
  duration?: string;
  lessons_count?: number;
  video_url?: string;
  lessons?: {
    title: string;
    duration: string;
    video_url?: string;
  }[];
}

export interface ActivityDay {
  date: string;
  count: number;
  intensity: 0 | 1 | 2 | 3 | 4;
}

export interface SidebarItem {
  label: string;
  href: string;
  iconName: string;
}
