"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { SIDEBAR_ITEMS, ICON_MAP } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative hidden md:flex flex-col h-screen border-r border-zinc-800/60 bg-[#09090b] text-zinc-400 transition-all duration-300 ease-in-out z-30",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center gap-3 h-20 px-6 border-b border-zinc-800/40">
        <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]">
          <GraduationCap className="size-5" />
        </div>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="font-bold text-lg text-white bg-clip-text bg-gradient-to-r from-white to-zinc-400 font-sans tracking-tight"
            >
              AetherLearn
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 flex flex-col gap-1.5 overflow-y-auto">
        {SIDEBAR_ITEMS.map((item) => {
          const IconComponent = ICON_MAP[item.iconName] || ICON_MAP['Code'];
          const isActive = activeTab === item.label;

          return (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={cn(
                "group relative flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium transition-all outline-none cursor-pointer select-none",
                isActive 
                  ? "text-white" 
                  : "hover:text-zinc-200 text-zinc-400"
              )}
            >
              {/* Active Tab Sliding Pill */}
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-zinc-900 border border-zinc-850 rounded-xl -z-10"
                />
              )}

              {/* Icon */}
              <div className="relative">
                <IconComponent 
                  className={cn(
                    "size-5 transition-transform duration-200 group-hover:scale-105",
                    isActive ? "text-purple-400" : "text-zinc-400"
                  )}
                />
              </div>

              {/* Label */}
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden whitespace-nowrap text-left"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Tooltip for Collapsed Sidebar */}
              {isCollapsed && (
                <div className="absolute left-22 scale-0 group-hover:scale-100 transition-all duration-150 origin-left bg-[#0f0f12] text-white text-xs px-2.5 py-1.5 rounded-md border border-zinc-800 shadow-xl pointer-events-none z-50 whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Collapse Toggle Button */}
      <div className="p-4 border-t border-zinc-800/40 flex items-center justify-end">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center size-9 rounded-xl border border-zinc-800 bg-[#0c0c0e] text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          aria-label="Toggle Sidebar"
        >
          {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
      </div>
    </aside>
  );
}
