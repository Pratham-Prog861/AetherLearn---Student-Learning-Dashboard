"use client";

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, BookOpen, Clock, Activity } from 'lucide-react';

export function AnalyticsCharts() {
  const [activePoint, setActivePoint] = useState<number | null>(null);

  // Weekly study hours dataset
  const weeklyData = [
    { day: 'Mon', hours: 2.5, date: 'June 4' },
    { day: 'Tue', hours: 4.0, date: 'June 5' },
    { day: 'Wed', hours: 1.5, date: 'June 6' },
    { day: 'Thu', hours: 6.2, date: 'June 7' },
    { day: 'Fri', hours: 3.8, date: 'June 8' },
    { day: 'Sat', duration: '5h 15m', hours: 5.25, date: 'June 9' },
    { day: 'Sun', hours: 6.0, date: 'June 10' }
  ];

  // SVG dimensions for the area chart
  const width = 500;
  const height = 180;
  const padding = 30;

  // Map data to SVG coordinates
  const points = weeklyData.map((d, index) => {
    const x = padding + (index * (width - padding * 2)) / (weeklyData.length - 1);
    const y = height - padding - (d.hours * (height - padding * 2)) / 7; // max scale 7 hours
    return { x, y, ...d, index };
  });

  // Build SVG path string for area fill and outline
  const linePath = points.reduce((path, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${path} L ${p.x} ${p.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full pb-10">
      
      {/* 1. Weekly Activity Area Chart (Spans 2 columns) */}
      <div className="lg:col-span-2 bg-[#0c0c0e] border border-zinc-850 p-6 rounded-2xl flex flex-col justify-between min-h-[300px] relative overflow-hidden group">
        {/* Subtle mesh background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.03),transparent_50%)] pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="size-3.5 text-purple-400" />
              Learning Velocity
            </span>
            <h3 className="text-base font-bold text-white mt-1">Study Hours Log</h3>
          </div>
          
          <div className="text-right">
            <span className="text-2xl font-extrabold text-white">29.25 hrs</span>
            <p className="text-[10px] text-emerald-400 font-semibold flex items-center justify-end gap-1">
              <span>+18% vs last week</span>
            </p>
          </div>
        </div>

        {/* SVG Area Chart */}
        <div className="flex-1 w-full relative mt-2 flex items-center justify-center">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible select-none">
            <defs>
              {/* Glow filter */}
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              {/* Fill Gradient */}
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(124, 58, 237)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="rgb(124, 58, 237)" stopOpacity="0.0" />
              </linearGradient>
              {/* Line Gradient */}
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>

            {/* Grid Lines */}
            {Array.from({ length: 4 }).map((_, i) => {
              const yVal = padding + (i * (height - padding * 2)) / 3;
              return (
                <line
                  key={i}
                  x1={padding}
                  y1={yVal}
                  x2={width - padding}
                  y2={yVal}
                  stroke="rgba(255,255,255,0.03)"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              );
            })}

            {/* Area Path */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              d={areaPath}
              fill="url(#areaGradient)"
            />

            {/* Outline Path */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              d={linePath}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Interactive Dots */}
            {points.map((p) => {
              const isActive = activePoint === p.index;
              return (
                <g key={p.index}>
                  {/* Outer halo on hover */}
                  {isActive && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="10"
                      fill="rgba(139,92,246,0.15)"
                      filter="url(#glow)"
                    />
                  )}
                  {/* Core dot */}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isActive ? "5" : "3.5"}
                    fill={isActive ? "#22d3ee" : "#8b5cf6"}
                    stroke="#0c0c0e"
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all duration-150"
                    onMouseEnter={() => setActivePoint(p.index)}
                    onMouseLeave={() => setActivePoint(null)}
                  />
                </g>
              );
            })}

            {/* Day Labels */}
            {points.map((p) => (
              <text
                key={p.index}
                x={p.x}
                y={height - 8}
                textAnchor="middle"
                fill="#52525b"
                fontSize="10"
                fontWeight="500"
              >
                {p.day}
              </text>
            ))}
          </svg>

          {/* Interactive Tooltip Overlay */}
          {activePoint !== null && (
            <div
              className="absolute bg-zinc-950 border border-zinc-800 p-2.5 rounded-xl text-[10px] shadow-2xl pointer-events-none transition-all duration-150 z-10"
              style={{
                left: `${(activePoint / (weeklyData.length - 1)) * 70 + 10}%`,
                top: '5px'
              }}
            >
              <span className="text-zinc-500 font-semibold block uppercase tracking-wider">{weeklyData[activePoint].date}</span>
              <strong className="text-white text-xs block mt-0.5">{weeklyData[activePoint].hours} hours studied</strong>
            </div>
          )}
        </div>
      </div>

      {/* 2. Concentric Category Rings (Spans 1 column) */}
      <div className="bg-[#0c0c0e] border border-zinc-850 p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
        <div>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-cyan-400" />
            Curriculum Balance
          </span>
          <h3 className="text-base font-bold text-white mt-1">Topic Distribution</h3>
        </div>

        {/* Concentric Circle Rings */}
        <div className="relative size-32 mx-auto my-4 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="size-full rotate-[-90deg] overflow-visible">
            {/* Ring 1: Frontend (Outer) - Purple */}
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.02)" strokeWidth="6" />
            <motion.circle
              cx="50" cy="50" r="40"
              fill="transparent"
              stroke="#8b5cf6"
              strokeWidth="6"
              strokeDasharray={2 * Math.PI * 40}
              initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - 0.78) }} // 78% progress
              transition={{ duration: 1.2, ease: "easeOut" }}
              strokeLinecap="round"
            />

            {/* Ring 2: Database (Middle) - Indigo */}
            <circle cx="50" cy="50" r="30" fill="transparent" stroke="rgba(255,255,255,0.02)" strokeWidth="6" />
            <motion.circle
              cx="50" cy="50" r="30"
              fill="transparent"
              stroke="#6366f1"
              strokeWidth="6"
              strokeDasharray={2 * Math.PI * 30}
              initial={{ strokeDashoffset: 2 * Math.PI * 30 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 30 * (1 - 0.45) }} // 45% progress
              transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
              strokeLinecap="round"
            />

            {/* Ring 3: AI (Inner) - Cyan */}
            <circle cx="50" cy="50" r="20" fill="transparent" stroke="rgba(255,255,255,0.02)" strokeWidth="6" />
            <motion.circle
              cx="50" cy="50" r="20"
              fill="transparent"
              stroke="#22d3ee"
              strokeWidth="6"
              strokeDasharray={2 * Math.PI * 20}
              initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 20 * (1 - 0.60) }} // 60% progress
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>

          {/* Central Percentage Label */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-lg font-extrabold text-white">61%</span>
            <span className="text-[8px] text-zinc-500 font-semibold uppercase tracking-wider">Average</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="size-2.5 rounded-full bg-purple-500" />
              <span className="text-zinc-400 font-medium">Frontend & UI</span>
            </div>
            <span className="font-bold text-zinc-200">78%</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="size-2.5 rounded-full bg-indigo-500" />
              <span className="text-zinc-400 font-medium">Database Mastery</span>
            </div>
            <span className="font-bold text-zinc-200">45%</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="size-2.5 rounded-full bg-cyan-400" />
              <span className="text-zinc-400 font-medium">AI Core Eng</span>
            </div>
            <span className="font-bold text-zinc-200">60%</span>
          </div>
        </div>
      </div>

    </div>
  );
}
