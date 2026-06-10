"use client";

import React from 'react';
import { motion } from 'motion/react';
import { SIDEBAR_ITEMS, ICON_MAP } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function MobileNav({ activeTab, setActiveTab }: MobileNavProps) {
  return (
    <nav className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-16 rounded-full border border-white/10 bg-[#09090b]/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-around px-3 z-40">
      {SIDEBAR_ITEMS.map((item) => {
        const IconComponent = ICON_MAP[item.iconName] || ICON_MAP['Code'];
        const isActive = activeTab === item.label;

        return (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.label)}
            className="relative flex flex-col items-center justify-center size-12 rounded-full cursor-pointer outline-none"
            aria-label={item.label}
          >
            {/* Active Pill Backdrop */}
            {isActive && (
              <motion.div
                layoutId="active-pill-mobile"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-full"
              />
            )}

            <IconComponent
              className={cn(
                "size-5.5 transition-transform duration-200",
                isActive ? "text-purple-400 scale-105" : "text-zinc-400"
              )}
            />
            
            <span
              className={cn(
                "text-[10px] mt-0.5 font-medium transition-colors duration-200",
                isActive ? "text-white font-semibold" : "text-zinc-500"
              )}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
