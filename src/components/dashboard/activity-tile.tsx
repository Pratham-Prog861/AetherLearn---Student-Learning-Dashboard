"use client";

import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { generateActivityData } from '@/lib/constants';
import { Sparkles, CalendarDays, Activity } from 'lucide-react';

export function ActivityTile() {
  const activityData = useMemo(() => generateActivityData(), []);

  // Intensity color mapper
  // 0: default dark surface, 1: low active, 2: medium active, 3: high active, 4: max active/glowing
  const getIntensityClass = (intensity: number) => {
    switch (intensity) {
      case 1:
        return 'bg-purple-950/60 border border-purple-900/40 text-purple-400';
      case 2:
        return 'bg-indigo-900/50 border border-indigo-700/30 text-indigo-300';
      case 3:
        return 'bg-indigo-600/70 border border-indigo-500/30 text-indigo-100';
      case 4:
        return 'bg-gradient-to-tr from-purple-500 to-cyan-400 border border-cyan-300/40 text-white shadow-[0_0_12px_rgba(34,211,238,0.25)]';
      default:
        return 'bg-zinc-900/80 border border-zinc-850 text-zinc-600';
    }
  };

  // Calculate stats from mock data
  const stats = useMemo(() => {
    const totalHours = activityData.reduce((acc, curr) => acc + curr.count, 0);
    const activeDays = activityData.filter(d => d.intensity > 0).length;
    const consistency = Math.round((activeDays / activityData.length) * 100);
    return { totalHours, activeDays, consistency };
  }, [activityData]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="relative col-span-1 lg:col-span-1 overflow-hidden rounded-[24px] border border-zinc-800/60 bg-[#0c0c0e] p-6 flex flex-col justify-between h-full group"
    >
      {/* Background soft glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-10 -right-10 size-48 rounded-full bg-purple-500/5 blur-[50px] transition-all duration-300 group-hover:scale-110" />
      </div>

      <div className="flex flex-col gap-5 h-full justify-between">
        {/* Title & Eyebrow */}
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="size-3.5 text-purple-400" />
              Consistency Metrics
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-semibold">
              Live Tracker
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight mt-2">
            Weekly Activity
          </h2>
          <p className="text-zinc-400 text-xs mt-1 leading-relaxed">
            Monitor daily study frequency and consistency patterns.
          </p>
        </div>

        {/* Contribution Grid */}
        <div className="flex flex-col gap-3 my-4 bg-zinc-950/40 border border-zinc-900 rounded-xl p-4.5">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <CalendarDays className="size-3.5" />
              Past 5 Weeks
            </span>
            <div className="flex items-center gap-1 text-[10px]">
              <span>Less</span>
              <div className="size-2.5 rounded bg-zinc-900 border border-zinc-850" />
              <div className="size-2.5 rounded bg-purple-950/60 border border-purple-900/40" />
              <div className="size-2.5 rounded bg-indigo-900/50 border border-indigo-700/30" />
              <div className="size-2.5 rounded bg-indigo-600/70 border border-indigo-500/30" />
              <div className="size-2.5 rounded bg-gradient-to-tr from-purple-500 to-cyan-400" />
              <span>More</span>
            </div>
          </div>

          {/* Grid Layout: 7 cols (Days of week) x 5 rows (Weeks) */}
          {/* We lay them out row-by-row or column-by-column. A flex wrap or grid of 7 columns works perfectly */}
          <div className="grid grid-cols-7 gap-2 mx-auto w-fit">
            {activityData.map((day, i) => (
              <motion.div
                key={day.date}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.01 }}
                whileHover={{ scale: 1.25, zIndex: 10 }}
                className={`size-6 rounded-md cursor-pointer transition-all duration-150 ${getIntensityClass(day.intensity)}`}
                title={`${day.date}: ${day.count} hours learned`}
              />
            ))}
          </div>
        </div>

        {/* Bottom statistics list */}
        <div className="grid grid-cols-2 gap-3 border-t border-zinc-850 pt-4 mt-auto">
          <div className="bg-[#0e0e11] border border-zinc-850 p-3 rounded-xl">
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Consistency</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-extrabold text-white">{stats.consistency}%</span>
              <span className="text-[10px] text-emerald-400 font-semibold">Active</span>
            </div>
          </div>
          <div className="bg-[#0e0e11] border border-zinc-850 p-3 rounded-xl">
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Study Hours</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-extrabold text-white">{stats.totalHours} hrs</span>
              <span className="text-[10px] text-purple-400 font-semibold">+8.2h wk</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
