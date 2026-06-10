"use client";

import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  className?: string;
  colorClassName?: string;
}

export function ProgressBar({ value, className, colorClassName }: ProgressBarProps) {
  // Clamp value between 0 and 100
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-1.5 text-xs font-semibold">
        <span className="text-zinc-500">Course Progress</span>
        <span className="text-zinc-300">{clampedValue}%</span>
      </div>
      <div className="relative w-full h-2 rounded-full bg-zinc-900/80 overflow-hidden">
        {/* Animated fill */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${clampedValue}%` }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 15,
            restDelta: 0.01
          }}
          className={cn(
            "h-full rounded-full",
            colorClassName || "bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400"
          )}
        />
        {/* Glow effect on the bar */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 opacity-30 pointer-events-none" />
      </div>
    </div>
  );
}
