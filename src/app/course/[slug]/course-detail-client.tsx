"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Course } from '@/types/course';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Clock, 
  CheckCircle2, 
  Circle, 
  BookOpen, 
  Download, 
  Code, 
  MessageSquare,
  Sparkles,
  Volume2,
  Tv,
  Maximize,
  Minimize
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CourseDetailClientProps {
  course: Course;
}

export function CourseDetailClient({ course }: CourseDetailClientProps) {
  // Lessons state
  const lessons = course.lessons || [];
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const activeLesson = lessons[activeLessonIndex] || { title: 'Lesson', duration: '0:00' };

  // Checked/Completed lessons state
  const [completedLessons, setCompletedLessons] = useState<Record<number, boolean>>({});

  // Initialize completed lessons based on progress percentage
  useEffect(() => {
    const percentDone = course.progress / 100;
    const initialCompletedCount = Math.round(lessons.length * percentDone);
    const initialCompleted: Record<number, boolean> = {};
    for (let i = 0; i < initialCompletedCount; i++) {
      initialCompleted[i] = true;
    }
    setCompletedLessons(initialCompleted);
  }, [course.progress, lessons.length]);

  // Tab State
  const [activeTab, setActiveTab] = useState('About');

  // Video state
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [feedback, setFeedback] = useState<{
    type: 'play' | 'pause' | 'forward5' | 'forward10' | 'backward5' | 'backward10' | null;
    id: number;
  }>({ type: null, id: 0 });

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetControlsTimer = () => {
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    // Only auto-hide if video is playing
    if (videoRef.current && !videoRef.current.paused) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  const showFeedback = (type: 'play' | 'pause' | 'forward5' | 'forward10' | 'backward5' | 'backward10' | null) => {
    setFeedback({ type, id: Date.now() });
  };

  // Notes state - persists per course via localStorage
  const [notes, setNotes] = useState('');
  useEffect(() => {
    const savedNotes = localStorage.getItem(`notes_${course.id}`);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes('');
    }
  }, [course.id]);

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem(`notes_${course.id}`, val);
  };

  // Change video source and play
  const handleLessonClick = (index: number) => {
    setActiveLessonIndex(index);
    
    if (videoRef.current) {
      videoRef.current.pause();
      
      // Tiny delay to reload the HTML5 player source
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.load();
          videoRef.current.play().catch((err) => {
            console.warn("Autoplay blocked or play failed:", err);
          });
        }
      }, 100);
    }
  };

  // Toggle play/pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
          .then(() => showFeedback('play'))
          .catch((err) => console.warn("Play failed:", err));
      } else {
        videoRef.current.pause();
        showFeedback('pause');
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  // Skip forward or backward by N seconds
  const skipSeconds = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(
        0,
        Math.min(videoRef.current.duration || 0, videoRef.current.currentTime + seconds)
      );
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  // Format time (e.g. 125 -> 2:05)
  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || !isFinite(timeInSeconds)) return '0:00';
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Seek video to clicked position on custom timeline
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const percentage = Math.max(0, Math.min(1, clickX / width));
      const newTime = percentage * duration;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Toggle fullscreen state on container
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((err) => console.error("Fullscreen error:", err));
    } else {
      document.exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch((err) => console.error("Fullscreen exit error:", err));
    }
  };

  // Handle transparent left/right double click and single click
  const handleZoneClick = (zone: 'left' | 'right', e: React.MouseEvent) => {
    resetControlsTimer();
    
    // If controls are hidden, show them first
    if (!showControls) {
      setShowControls(true);
      
      // Still allow double tap to skip when controls are hidden
      if (e.detail === 2) {
        if (zone === 'right') {
          skipSeconds(10);
          showFeedback('forward10');
        } else {
          skipSeconds(-10);
          showFeedback('backward10');
        }
      }
      return;
    }

    // If controls are shown, check for double click to skip
    if (e.detail === 2) {
      if (zone === 'right') {
        skipSeconds(10);
        showFeedback('forward10');
      } else {
        skipSeconds(-10);
        showFeedback('backward10');
      }
    } else {
      // Single click on background zone hides controls
      setShowControls(false);
    }
  };

  // Synchronize controls timer on play/pause
  useEffect(() => {
    resetControlsTimer();
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  // Keyboard shortcut listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' || 
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.getAttribute('contenteditable') === 'true'
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (key === 'arrowright') {
        e.preventDefault();
        skipSeconds(5);
        showFeedback('forward5');
      } else if (key === 'arrowleft') {
        e.preventDefault();
        skipSeconds(-5);
        showFeedback('backward5');
      } else if (key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen to native fullscreen changes (e.g. user pressing Escape key)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
    resetControlsTimer();
  };

  const handleMouseLeave = () => {
    if (videoRef.current && !videoRef.current.paused) {
      setShowControls(false);
    }
  };

  // Change speed
  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  // Toggle check/uncheck lesson
  const toggleLessonCheck = (index: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering video reload
    setCompletedLessons(prev => {
      const updated = { ...prev, [index]: !prev[index] };
      return updated;
    });
  };

  // Calculate dynamic progress based on user checkbox clicks
  const checkedCount = Object.values(completedLessons).filter(Boolean).length;
  const computedProgress = lessons.length ? Math.round((checkedCount / lessons.length) * 100) : 0;

  // Active video URL
  const activeVideoUrl = lessons[activeLessonIndex]?.video_url || course.video_url;

  return (
    <div className="min-h-screen bg-[#060606] text-zinc-100 font-sans flex flex-col">
      {/* Top Header Row */}
      <header className="h-20 border-b border-zinc-800/40 bg-[#060606]/85 backdrop-blur-md sticky top-0 z-30 px-6 md:px-8 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group font-semibold text-sm outline-none"
        >
          <ArrowLeft className="size-4 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Dashboard
        </Link>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 text-xs font-semibold">
          <Sparkles className="size-3.5" />
          Interactive Session
        </div>
      </header>

      {/* Main Course Workspace Grid */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
        
        {/* Left Panel: Video Player & Tabs (Spans 2 columns) */}
        <section className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Custom Video Wrapper */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={cn(
              "relative overflow-hidden group shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 bg-[#020202]",
              isFullscreen 
                ? "w-screen h-screen rounded-none border-none fixed inset-0 z-50" 
                : "w-full aspect-video rounded-3xl border border-zinc-800/70"
            )}
          >
            
            {/* SVG Noise filter overlay inside player */}
            <div 
              className="absolute inset-0 opacity-[0.008] pointer-events-none mix-blend-overlay z-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
              }}
            />

            <video
              ref={videoRef}
              src={activeVideoUrl}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              playsInline
              preload="auto"
              className="w-full h-full object-cover cursor-pointer"
            />

            {/* Transparent Skip/Play Zones */}
            <div className="absolute inset-0 z-10 flex pointer-events-auto">
              <div 
                className="w-1/2 h-full cursor-pointer"
                onClick={(e) => handleZoneClick('left', e)}
              />
              <div 
                className="w-1/2 h-full cursor-pointer"
                onClick={(e) => handleZoneClick('right', e)}
              />
            </div>

            {/* Center Play/Pause Overlay - visible when controls are shown */}
            {showControls && (
              <div 
                className="absolute inset-0 bg-black/30 flex items-center justify-center z-20 cursor-pointer pointer-events-auto"
                onClick={() => setShowControls(false)}
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.stopPropagation(); // Avoid hiding controls
                    togglePlay();
                  }}
                  className="size-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl relative border-4 border-white/20"
                >
                  {isPlaying ? (
                    <Pause className="size-6 fill-black" />
                  ) : (
                    <Play className="size-6 fill-black ml-1" />
                  )}
                </motion.button>
              </div>
            )}

            {/* Visual Feedback Overlays */}
            <AnimatePresence>
              {feedback.type === 'play' && (
                <motion.div 
                  key={feedback.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-40"
                >
                  <div className="size-20 rounded-full bg-black/60 flex items-center justify-center text-white border border-white/10">
                    <Play className="size-8 fill-white ml-1" />
                  </div>
                </motion.div>
              )}
              {feedback.type === 'pause' && (
                <motion.div 
                  key={feedback.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-40"
                >
                  <div className="size-20 rounded-full bg-black/60 flex items-center justify-center text-white border border-white/10">
                    <Pause className="size-8 fill-white" />
                  </div>
                </motion.div>
              )}
              {feedback.type && feedback.type.startsWith('forward') && (
                <motion.div 
                  key={feedback.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 0.8, x: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/10 to-transparent flex flex-col items-center justify-center pointer-events-none z-40 text-white gap-1"
                >
                  <div className="flex gap-0.5">
                    <Play className="size-6 fill-white" />
                    <Play className="size-6 fill-white" />
                  </div>
                  <span className="text-xs font-bold font-sans tracking-wide">
                    {feedback.type === 'forward10' ? '+10s' : '+5s'}
                  </span>
                </motion.div>
              )}
              {feedback.type && feedback.type.startsWith('backward') && (
                <motion.div 
                  key={feedback.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 0.8, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-white/10 to-transparent flex flex-col items-center justify-center pointer-events-none z-40 text-white gap-1"
                >
                  <div className="flex gap-0.5">
                    <Play className="size-6 fill-white rotate-180" />
                    <Play className="size-6 fill-white rotate-180" />
                  </div>
                  <span className="text-xs font-bold font-sans tracking-wide">
                    {feedback.type === 'backward10' ? '-10s' : '-5s'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Control Bar Overlay */}
            <div className={cn(
              "absolute bottom-4 left-4 right-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-850 p-3.5 rounded-2xl flex flex-col gap-3 transition-all duration-300 z-30",
              showControls ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none translate-y-2"
            )}>
              
              {/* Timeline Seekbar */}
              <div 
                className="w-full h-1.5 bg-zinc-800/80 rounded-full cursor-pointer relative group/timeline"
                onClick={handleSeek}
              >
                {/* Progress bar */}
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full absolute left-0 top-0"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                />
                {/* Scrub Handle */}
                <div 
                  className="size-3 rounded-full bg-white absolute top-1/2 -translate-y-1/2 -translate-x-1/2 opacity-0 group-hover/timeline:opacity-100 transition-opacity shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                  style={{ left: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>

              {/* Controls Row */}
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={togglePlay}
                    className="size-8.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                  >
                    {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 fill-current ml-0.5" />}
                  </button>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wide">
                      Playing Lesson {activeLessonIndex + 1} • {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                    <span className="text-xs font-semibold text-zinc-200 line-clamp-1">{activeLesson.title}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Speed Controller */}
                  <div className="flex items-center gap-1.5 text-[10px] font-bold">
                    {[1, 1.25, 1.5, 2].map((speed) => (
                      <button
                        key={speed}
                        onClick={() => handleSpeedChange(speed)}
                        className={`px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors ${playbackSpeed === speed ? 'bg-purple-600 border-purple-500 text-white' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'}`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>

                  {/* Fullscreen Button */}
                  <button 
                    onClick={toggleFullscreen}
                    className="size-8.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                    title="Toggle Fullscreen (F)"
                  >
                    {isFullscreen ? <Minimize className="size-4.5" /> : <Maximize className="size-4.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Video Metadata */}
          <div className="flex flex-col gap-3 border-b border-zinc-900 pb-5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                {course.category}
              </span>
              <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                <Clock className="size-3.5" />
                Lesson {activeLessonIndex + 1} of {lessons.length} • {activeLesson.duration}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {course.title}
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed mt-1">
              {course.description}
            </p>
          </div>

          {/* Details / Notes / Resources Tabs */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center border-b border-zinc-900 pb-1 gap-1.5">
              {['About', 'Resources', 'Notes Pad'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider relative cursor-pointer outline-none transition-colors ${activeTab === tab ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" 
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[160px] text-sm text-zinc-400 leading-relaxed bg-[#0c0c0e]/50 border border-zinc-900 p-5 rounded-2xl">
              {activeTab === 'About' && (
                <div className="flex flex-col gap-3">
                  <h4 className="font-semibold text-zinc-200">What you will learn in this session:</h4>
                  <ul className="list-disc list-inside flex flex-col gap-1.5 mt-1 text-xs">
                    <li>Core compiler pipelines and caching layers.</li>
                    <li>Row level database architecture design parameters.</li>
                    <li>Production-level deployment workflows and edge optimization metrics.</li>
                    <li>Managing active state transitions with spring physics.</li>
                  </ul>
                </div>
              )}

              {activeTab === 'Resources' && (
                <div className="flex flex-col gap-3">
                  <h4 className="font-semibold text-zinc-200">Attached Study Resources:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1 text-xs font-semibold">
                    <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-850 hover:border-zinc-750 text-zinc-300 hover:text-white transition-colors">
                      <span className="flex items-center gap-2">
                        <Download className="size-4 text-purple-400" />
                        Syllabus Catalog PDF
                      </span>
                      <span className="text-[10px] text-zinc-500">1.2 MB</span>
                    </a>
                    <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-850 hover:border-zinc-750 text-zinc-300 hover:text-white transition-colors">
                      <span className="flex items-center gap-2">
                        <Code className="size-4 text-indigo-400" />
                        GitHub Starter Code
                      </span>
                      <span className="text-[10px] text-zinc-500">Public Repo</span>
                    </a>
                    <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-850 hover:border-zinc-750 text-zinc-300 hover:text-white transition-colors">
                      <span className="flex items-center gap-2">
                        <MessageSquare className="size-4 text-cyan-400" />
                        Discord Study Group
                      </span>
                      <span className="text-[10px] text-zinc-500">12k members</span>
                    </a>
                  </div>
                </div>
              )}

              {activeTab === 'Notes Pad' && (
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">YOUR PRIVATE NOTES (Saves locally automatically)</span>
                  <textarea
                    value={notes}
                    onChange={handleNotesChange}
                    placeholder="Jot down notes, command snippets, or key definitions here..."
                    className="w-full min-h-[120px] bg-zinc-950/60 border border-zinc-850 rounded-xl p-3 text-xs font-mono text-zinc-300 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all leading-relaxed"
                  />
                </div>
              )}
            </div>
          </div>

        </section>

        {/* Right Panel: Course Syllabus & Checklist Sidebar */}
        <section className="bg-[#0c0c0e] border border-zinc-850 p-6 rounded-[28px] h-fit flex flex-col gap-6 shadow-xl relative overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Curriculum Tracker</span>
              <h3 className="text-base font-bold text-white mt-1">Course Syllabus</h3>
            </div>
            
            <div className="text-right">
              <span className="text-sm font-bold text-purple-400">{computedProgress}%</span>
              <span className="text-[8px] text-zinc-500 block">Progress</span>
            </div>
          </div>

          {/* Dynamic Progress Bar */}
          <div className="relative w-full h-1.5 bg-zinc-850 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${computedProgress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500"
            />
          </div>

          {/* Syllabus Lessons List */}
          <div className="flex flex-col gap-2.5 max-h-[420px] overflow-y-auto pr-1">
            {lessons.map((lesson, index) => {
              const isActive = activeLessonIndex === index;
              const isChecked = !!completedLessons[index];

              return (
                <button
                  key={index}
                  onClick={() => handleLessonClick(index)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-200 outline-none select-none group/lesson ${isActive ? 'bg-purple-600/5 border-purple-500/35 text-white' : 'bg-[#0f0f12]/40 border-zinc-900 hover:border-zinc-800 text-zinc-400'}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Checkbox trigger */}
                    <div 
                      onClick={(e) => toggleLessonCheck(index, e)}
                      className="cursor-pointer shrink-0 transition-transform duration-150 active:scale-90"
                      title={isChecked ? "Mark incomplete" : "Mark complete"}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="size-5 text-purple-400 fill-purple-950/20" />
                      ) : (
                        <Circle className="size-5 text-zinc-600 hover:text-purple-400 transition-colors" />
                      )}
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Module {index + 1}</span>
                      <span className={`text-xs font-semibold mt-0.5 line-clamp-1 group-hover/lesson:text-zinc-200 transition-colors ${isActive ? 'text-zinc-100 font-bold' : 'text-zinc-400'}`}>
                        {lesson.title}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] text-zinc-500 font-medium">{lesson.duration}</span>
                    {isActive ? (
                      <div className="size-5 bg-purple-500 rounded-md flex items-center justify-center text-white">
                        <Play className="size-2.5 fill-current ml-0.5" />
                      </div>
                    ) : (
                      <div className="size-5 rounded-md flex items-center justify-center text-zinc-700 opacity-0 group-hover/lesson:opacity-100 transition-opacity">
                        <Play className="size-2.5 fill-current ml-0.5" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

        </section>
      </main>
    </div>
  );
}
