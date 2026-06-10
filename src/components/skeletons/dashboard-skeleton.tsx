import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardSkeleton() {
  return (
    <div className="flex-1 flex flex-col p-6 md:p-8 lg:p-10 bg-[#060606] overflow-y-auto">
      {/* Top Header Skeleton */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28 bg-zinc-800/60" />
          <Skeleton className="h-8 w-48 bg-zinc-800/60" />
        </div>
        <Skeleton className="size-10 rounded-full bg-zinc-800/60" />
      </div>

      {/* Bento Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-max lg:auto-rows-fr max-w-7xl mx-auto w-full">
        {/* Hero Tile Skeleton (col-span-2) */}
        <div className="col-span-1 lg:col-span-2 rounded-[24px] border border-zinc-800/40 bg-[#0c0c0e]/80 p-8 flex flex-col justify-between min-h-[260px] animate-pulse">
          <div className="flex flex-col gap-3">
            <Skeleton className="h-6 w-32 bg-zinc-850" />
            <Skeleton className="h-10 w-80 bg-zinc-850" />
            <Skeleton className="h-4 w-96 bg-zinc-850" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-zinc-800/40 pt-6 mt-8">
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-lg bg-zinc-850" />
              <div className="flex flex-col gap-1">
                <Skeleton className="h-3 w-10 bg-zinc-850" />
                <Skeleton className="h-4 w-16 bg-zinc-850" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-lg bg-zinc-850" />
              <div className="flex flex-col gap-1">
                <Skeleton className="h-3 w-10 bg-zinc-850" />
                <Skeleton className="h-4 w-16 bg-zinc-850" />
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <Skeleton className="size-8 rounded-lg bg-zinc-850" />
              <div className="flex flex-col gap-1">
                <Skeleton className="h-3 w-10 bg-zinc-850" />
                <Skeleton className="h-4 w-16 bg-zinc-850" />
              </div>
            </div>
          </div>
        </div>

        {/* Activity Tile Skeleton (col-span-1) */}
        <div className="col-span-1 rounded-[24px] border border-zinc-800/40 bg-[#0c0c0e]/80 p-6 flex flex-col justify-between min-h-[360px] animate-pulse">
          <div>
            <Skeleton className="h-4 w-28 bg-zinc-850" />
            <Skeleton className="h-6 w-36 bg-zinc-850 mt-2.5" />
            <Skeleton className="h-4 w-52 bg-zinc-850 mt-2" />
          </div>
          <div className="flex flex-col gap-3 my-4 bg-zinc-950/20 border border-zinc-900 rounded-xl p-4.5">
            <div className="flex items-center justify-between">
              <Skeleton className="h-3.5 w-24 bg-zinc-850" />
              <Skeleton className="h-3 w-16 bg-zinc-850" />
            </div>
            <div className="grid grid-cols-7 gap-2 mx-auto w-fit">
              {Array.from({ length: 35 }).map((_, i) => (
                <div key={i} className="size-6 rounded bg-zinc-900" />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-zinc-850 pt-4 mt-auto">
            <Skeleton className="h-14 rounded-xl bg-zinc-850" />
            <Skeleton className="h-14 rounded-xl bg-zinc-850" />
          </div>
        </div>

        {/* Course Cards Grid Skeleton (col-span-2) */}
        <div className="col-span-1 lg:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-zinc-850 bg-[#0c0c0e]/80 p-6 flex flex-col justify-between gap-5 min-h-[180px] animate-pulse"
              >
                <div className="flex items-start justify-between">
                  <Skeleton className="size-11 rounded-xl bg-zinc-850" />
                </div>
                <div className="flex-1 mt-2">
                  <Skeleton className="h-5 w-48 bg-zinc-850" />
                </div>
                <div className="w-full mt-auto">
                  <div className="flex justify-between items-center mb-1.5">
                    <Skeleton className="h-3 w-20 bg-zinc-850" />
                    <Skeleton className="h-3 w-8 bg-zinc-850" />
                  </div>
                  <Skeleton className="h-2 w-full rounded-full bg-zinc-850" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
