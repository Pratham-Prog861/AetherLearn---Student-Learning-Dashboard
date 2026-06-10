"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Course } from '@/types/course';
import { Sidebar } from './sidebar';
import { MobileNav } from './mobile-nav';
import { BentoGrid } from './bento-grid';
import { HeroTile } from './hero-tile';
import { ActivityTile } from './activity-tile';
import { CourseGrid } from './course-grid';
import { CourseCard } from './course-card';
import { AnalyticsCharts } from './analytics-charts';
import { 
  Database, 
  AlertCircle, 
  Award, 
  Hourglass, 
  Settings as SettingsIcon, 
  BookOpen, 
  Bell, 
  User, 
  Shield, 
  Globe,
  Sliders,
  Check
} from 'lucide-react';

interface DashboardShellProps {
  courses: Course[];
  isDemoMode: boolean;
}

export function DashboardShell({ courses, isDemoMode }: DashboardShellProps) {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Calculate quick metrics for the dashboard header
  const completedCount = courses.filter(c => c.progress === 100).length;
  const inProgressCount = courses.filter(c => c.progress > 0 && c.progress < 100).length;

  return (
    <div className="flex h-screen w-screen bg-[#060606] overflow-hidden text-zinc-100 font-sans">
      {/* Collapsible Sidebar for Desktop */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative h-full">
        {/* Top Header */}
        <header className="flex items-center justify-between h-20 px-6 md:px-8 border-b border-zinc-800/40 bg-[#060606]/85 backdrop-blur-md z-20">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Aether Academy</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Demo Mode Badge */}
            {isDemoMode && (
              <div 
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium cursor-help"
                title="Supabase table not found, running with offline mock data. Refer to schema.sql to set up your tables."
              >
                <AlertCircle className="size-3.5" />
                Demo Mode (SQL pending)
              </div>
            )}

            {/* Quick Profile Icon */}
            <div className="flex items-center gap-3 bg-zinc-900/40 border border-zinc-850 py-1.5 px-3.5 rounded-xl">
              <div className="size-7 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                PR
              </div>
              <span className="hidden md:inline text-xs font-semibold text-zinc-300">Pratham</span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 pb-28 md:pb-10 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              {activeTab === 'Dashboard' && (
                <div className="flex flex-col gap-6 w-full">
                  <BentoGrid>
                    {/* Hero banner - Spans 2 cols on desktop */}
                    <HeroTile />
                    
                    {/* GitHub style contributions map - Spans 1 col, acts as a high-consistency visual card */}
                    <ActivityTile />

                    {/* Server component course lists grid - Spans 3 cols */}
                    <section className="col-span-1 lg:col-span-3 flex flex-col gap-4">
                      <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                        <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                          <BookOpen className="size-4.5 text-purple-400" />
                          Enrolled Courses
                        </h2>
                        <span className="text-xs text-zinc-400 font-medium">{courses.length} Courses Total</span>
                      </div>
                      <CourseGrid courses={courses} />
                    </section>
                  </BentoGrid>
                </div>
              )}

              {activeTab === 'Courses' && (
                <div className="max-w-7xl mx-auto flex flex-col gap-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
                    <div>
                      <h1 className="text-2xl font-extrabold text-white tracking-tight">Your Courses</h1>
                      <p className="text-zinc-400 text-sm mt-1">Manage and track your technical learning curriculum.</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <div className="bg-zinc-900 border border-zinc-800 px-3.5 py-2 rounded-xl">
                        Completed: <strong className="text-white">{completedCount}</strong>
                      </div>
                      <div className="bg-zinc-900 border border-zinc-800 px-3.5 py-2 rounded-xl">
                        In Progress: <strong className="text-white">{inProgressCount}</strong>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course, index) => (
                      <CourseCard key={course.id} course={course} index={index} />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Analytics' && (
                <div className="max-w-4xl mx-auto flex flex-col gap-6">
                  <div className="border-b border-zinc-800 pb-5">
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">Performance & Insights</h1>
                    <p className="text-zinc-400 text-sm mt-1">Advanced metrics mapping your daily learning progress.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-[#0c0c0e] border border-zinc-850 p-6 rounded-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-center size-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        <Award className="size-5" />
                      </div>
                      <div>
                        <span className="text-xs text-zinc-500 font-bold uppercase tracking-wide">Completion Rate</span>
                        <h3 className="text-2xl font-extrabold text-white mt-1">
                          {courses.length ? Math.round((completedCount / courses.length) * 100) : 0}%
                        </h3>
                      </div>
                    </div>

                    <div className="bg-[#0c0c0e] border border-zinc-850 p-6 rounded-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-center size-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        <Hourglass className="size-5" />
                      </div>
                      <div>
                        <span className="text-xs text-zinc-500 font-bold uppercase tracking-wide">Weekly Goal</span>
                        <h3 className="text-2xl font-extrabold text-white mt-1">14.5 / 20 hrs</h3>
                      </div>
                    </div>

                    <div className="bg-[#0c0c0e] border border-zinc-850 p-6 rounded-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-center size-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        <Database className="size-5" />
                      </div>
                      <div>
                        <span className="text-xs text-zinc-500 font-bold uppercase tracking-wide">DataSource Sync</span>
                        <h3 className="text-sm font-semibold text-zinc-300 mt-2">
                          {isDemoMode ? 'Offline Mock Fallback' : 'Connected to Supabase'}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Render Custom SVG Charts Component */}
                  <div className="mt-4">
                    <AnalyticsCharts />
                  </div>
                </div>
              )}

              {activeTab === 'Settings' && (
                <div className="max-w-2xl mx-auto flex flex-col gap-6">
                  <div className="border-b border-zinc-800 pb-5">
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">System Settings</h1>
                    <p className="text-zinc-400 text-sm mt-1">Manage user preferences and customization profiles.</p>
                  </div>

                  <div className="flex flex-col gap-6 bg-[#0c0c0e] border border-zinc-850 p-6 md:p-8 rounded-2xl">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-850 pb-3">
                      <Sliders className="size-5 text-purple-400" />
                      Account Preferences
                    </h3>

                    <div className="flex flex-col gap-5 text-sm">
                      {/* Toggles */}
                      <div className="flex items-center justify-between py-2 border-b border-zinc-900">
                        <div className="flex flex-col gap-1">
                          <span className="font-semibold text-zinc-200">Email Notifications</span>
                          <span className="text-xs text-zinc-500">Receive system-wide announcements and deadline reminders.</span>
                        </div>
                        <button 
                          onClick={() => setEmailNotifications(!emailNotifications)}
                          className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-200 ${emailNotifications ? 'bg-purple-600' : 'bg-zinc-800'}`}
                        >
                          <div className={`size-4 rounded-full bg-white transition-transform duration-200 ${emailNotifications ? 'translate-x-5' : 'translate-x-0'}`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between py-2 border-b border-zinc-900">
                        <div className="flex flex-col gap-1">
                          <span className="font-semibold text-zinc-200">Weekly Progress Report</span>
                          <span className="text-xs text-zinc-500">Get a summary of study velocity and completion rates in your inbox.</span>
                        </div>
                        <button 
                          onClick={() => setWeeklyReport(!weeklyReport)}
                          className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-200 ${weeklyReport ? 'bg-purple-600' : 'bg-zinc-800'}`}
                        >
                          <div className={`size-4 rounded-full bg-white transition-transform duration-200 ${weeklyReport ? 'translate-x-5' : 'translate-x-0'}`} />
                        </button>
                      </div>

                      {/* Info Sections */}
                      <div className="flex items-center gap-4.5 py-3.5 px-4 bg-[#0e0e11] border border-zinc-850 rounded-xl mt-2 text-zinc-400">
                        <Shield className="size-5 text-purple-400 shrink-0" />
                        <div>
                          <span className="font-semibold text-zinc-200 text-xs block">Data Privacy & RLS</span>
                          <span className="text-zinc-500 text-xs block mt-0.5">Database connectivity is protected by Row Level Security (RLS) policies. Only public selectors are active.</span>
                        </div>
                      </div>

                      {/* Save Button */}
                      <div className="flex justify-end mt-4">
                        <button
                          onClick={handleSaveSettings}
                          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.25)] hover:from-purple-500 hover:to-indigo-500 transition-all active:scale-98"
                        >
                          {saveSuccess ? (
                            <>
                              <Check className="size-4" />
                              Changes Saved!
                            </>
                          ) : 'Save Preferences'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Floating Mobile Bottom Nav */}
        <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}
