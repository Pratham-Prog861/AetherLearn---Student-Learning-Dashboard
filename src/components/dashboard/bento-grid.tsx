import React from 'react';
import { cn } from '@/lib/utils';

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-auto max-w-7xl mx-auto w-full",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoItemProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoItem({ children, className }: BentoItemProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-zinc-800/60 bg-[#0c0c0e] hover:border-zinc-700/60 transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
