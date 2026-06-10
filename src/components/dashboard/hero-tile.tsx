"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Flame, Sparkles, Trophy, Calendar } from 'lucide-react';

export function HeroTile() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative col-span-1 lg:col-span-2 overflow-hidden rounded-[24px] border border-zinc-800/60 bg-[#0c0c0e] p-8 md:p-10 flex flex-col justify-between min-h-[260px] group"
    >
      {/* Animated Glow Mesh Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Soft floating blur */}
        <motion.div
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -20, 15, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-20 -right-20 size-80 rounded-full bg-indigo-500/10 blur-[80px]"
        />
        <motion.div
          animate={{
            x: [0, -15, 20, 0],
            y: [0, 15, -20, 0],
            scale: [1, 0.9, 1.05, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -bottom-20 -left-20 size-80 rounded-full bg-purple-500/8 blur-[80px]"
        />
        {/* Radial mesh accent */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_60%)]" />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10 w-full">
        {/* Welcome message */}
        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 text-xs font-semibold w-fit">
            <Sparkles className="size-3.5" />
            Premium Account
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white font-sans tracking-tight mt-2 leading-tight">
            Welcome back, Pratham 👋
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-md mt-1 leading-relaxed">
            You're doing excellent this week. Keep up the pace and finish your database course.
          </p>
        </div>

        {/* Daily Learning Streak Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="relative flex items-center gap-4 bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md p-5 rounded-2xl md:min-w-[220px] shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden group/streak"
        >
          {/* Subtle hover gradient border overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-cyan-500/10 opacity-0 group-hover/streak:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="flex items-center justify-center size-12 rounded-xl bg-orange-500/10 text-orange-500 border border-orange-500/20 relative shadow-[0_0_15px_rgba(249,115,22,0.1)]">
            <Flame className="size-6 fill-orange-500/20 animate-pulse" />
          </div>
          
          <div className="flex flex-col">
            <span className="text-xs text-zinc-500 font-semibold tracking-wider uppercase">Daily Streak</span>
            <span className="text-2xl font-extrabold text-white tracking-tight mt-0.5">7 Day Streak</span>
          </div>
        </motion.div>
      </div>

      {/* Mini Stats Footer */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-zinc-800/40 pt-6 mt-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-8 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Trophy className="size-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Rank</span>
            <span className="text-sm font-semibold text-zinc-200">Top 5%</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Calendar className="size-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Next Exam</span>
            <span className="text-sm font-semibold text-zinc-200">June 18</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center justify-center size-8 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Sparkles className="size-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Certificates</span>
            <span className="text-sm font-semibold text-zinc-200">3 Earned</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
