"use client";

import React, { useEffect } from 'react';
import { AlertTriangle, RefreshCw, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error to monitoring services
    console.error('Unhandled app error:', error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#060606] text-white p-6 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.05),transparent_60%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="flex flex-col items-center max-w-md w-full bg-[#0c0c0e]/85 border border-zinc-800/80 p-8 md:p-10 rounded-[28px] shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-md relative z-10 text-center"
      >
        {/* Error icon with floating glow */}
        <div className="flex items-center justify-center size-14 rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.15)] mb-6">
          <AlertTriangle className="size-7" />
        </div>

        <h1 className="text-2xl font-extrabold text-white tracking-tight mb-2">
          Something went wrong
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed mb-8">
          An error occurred while loading the dashboard. Please verify that your Supabase credentials are correct and that the database is active.
        </p>

        {/* Technical details accordion (for debugging) */}
        {error.message && (
          <div className="w-full text-left bg-zinc-950/80 border border-zinc-900 rounded-xl p-4 mb-8 overflow-x-auto max-h-32 text-xs font-mono text-zinc-500">
            <span className="text-zinc-400 font-semibold block mb-1">Details:</span>
            {error.message}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-zinc-800 bg-[#0c0c0e] text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors text-sm font-semibold cursor-pointer"
          >
            <ChevronLeft className="size-4" />
            Reload Page
          </button>
          
          <button
            onClick={() => reset()}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.25)] transition-all text-sm font-semibold cursor-pointer"
          >
            <RefreshCw className="size-4 animate-spin-hover" />
            Try again
          </button>
        </div>
      </motion.div>
    </main>
  );
}
