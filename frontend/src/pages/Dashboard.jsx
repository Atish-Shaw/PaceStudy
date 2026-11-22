import { useState, useEffect } from "react";
import { Link} from "react-router-dom";
import {
  Play,
  Square,
  RotateCcw,
  ArrowUpRight,
  Clock,
  Layers,
  Target,
  Flame,
  Calendar,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";


export default function Dashboard() {
  const { user} = useAuth();

  // Stopwatch timer state (00:00:00)
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Timer interval
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  // Format seconds as MM:SS or HH:MM:SS (starts at 00:00)
  function formatTime(totalSecs) {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0
      ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
      : `${pad(mins)}:${pad(secs)}`;
  }

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const displayName = user.username || user.email?.split("@")[0] || "Learner";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div className="relative flex min-h-screen flex-col  text-white font-sans selection:bg-[#FC4C02] selection:text-white overflow-x-hidden">
      
      {/* MAIN HERO SECTION */}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-6 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* LEFT COLUMN (4 cols): User Details Card + Subject Previews Card */}
          <div className="space-y-6 lg:col-span-4">
            {/* 1. Small Square-Style User Profile & Stats Card */}
            <div className="rounded-2xl border border-white/8 bg-[#0B0B0F]/85 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FC4C02]/40 bg-linear-to-br from-[#FC4C02] to-[#9A2B09] font-mono text-lg font-bold text-white shadow-[0_0_25px_rgba(252,76,2,0.25)]">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B2B]">
                    Active Pacer
                  </p>
                  <h2 className="truncate text-xl font-semibold text-white">
                    {displayName}
                  </h2>
                  
                </div>
              </div>

              {/* 3 Stat Tiles: Total Subjects, Total Sessions, Hr/Day Goal */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-white/8 pt-5">
                <div className="rounded-xl border border-white/6 bg-white/2 p-3 text-center">
                  <Layers className="mx-auto h-4 w-4 text-[#FF6B2B]" />
                  <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                    0
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Subjects
                  </p>
                </div>

                <div className="rounded-xl border border-white/6 bg-white/2 p-3 text-center">
                  <Clock className="mx-auto h-4 w-4 text-[#FF6B2B]" />
                  <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                    0
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Sessions
                  </p>
                </div>

                <div className="rounded-xl border border-white/6 bg-white/2 p-3 text-center">
                  <Target className="mx-auto h-4 w-4 text-[#FF6B2B]" />
                  <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                    0
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Hr / Day
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Same-Width Subject Preview Card + Extend Button */}
            <div className="rounded-2xl border border-white/8 bg-[#0B0B0F]/85 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B2B]">
                    My Subjects
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    Subject Splits
                  </h3>
                </div>

                <Link
                  to="/subjects"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/4 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#FC4C02]/50 hover:bg-[#FC4C02]/10 hover:text-white"
                >
                  Extend
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B2B]" />
                </Link>
              </div>

              {/* 3 Subject Items Styled Like Home.jsx Sample Data */}
              <div className="mt-5 space-y-3.5">
                
              </div>
            </div>
          </div>

          {/* MIDDLE / RIGHT COLUMN (8 cols): Top Live Timer + Empty Workspace Below */}
          <div className="space-y-6 lg:col-span-8">
            {/* Top Live Study Timer Card */}
            <div className="rounded-2xl border border-white/8 bg-[#0B0B0F]/85 p-8 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-5">
                <div className="inline-flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isRunning ? "bg-[#FC4C02] animate-pulse" : "bg-zinc-600"
                    }`}
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    {isRunning ? "Session In Progress" : "Live Focus Stopwatch"}
                  </span>
                </div>

                {/* Current Date Pill */}
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/8 bg-white/3 px-3 py-1.5 font-mono text-xs text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  {todayFormatted}
                </div>
              </div>

              {/* Big Tabular Timer Display (00:00) + Start / Stop Controls */}
              <div className="py-10 text-center">
                <div className="font-mono text-6xl font-bold tracking-tight text-white sm:text-7xl">
                  {formatTime(seconds)}
                </div>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                  {seconds >= 3600 ? "HRS : MIN : SEC" : "MIN : SEC"}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsRunning(true)}
                    disabled={isRunning}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[#08080A] shadow-[0_0_25px_rgba(255,255,255,0.16)] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-[#08080A]" />
                    Start
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsRunning(false)}
                    disabled={!isRunning}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FC4C02]/40 bg-[#FC4C02]/15 px-7 py-3 text-sm font-semibold text-[#FF6B2B] transition hover:bg-[#FC4C02]/25 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <Square className="h-4 w-4 fill-[#FF6B2B]" />
                    Stop
                  </button>

                  {seconds > 0 && !isRunning && (
                    <button
                      type="button"
                      onClick={() => setSeconds(0)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm font-medium text-zinc-400 transition hover:border-white/25 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Below Timer: Clean Empty Slot Ready for Next Feature */}
            <div className="flex min-h-65 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0B0B0F]/50 p-8 text-center backdrop-blur-md">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                Session Feed &amp; Daily Log Slot
              </p>
              <p className="mt-2 max-w-md text-sm text-zinc-400">
                Reserved for your upcoming active session logger, subject tagger, or
                recent activity stream.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER (Matching Theme) */}
      <footer className="relative z-10 mt-12 border-t border-white/8 bg-[#08080A]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="text-lg font-extrabold tracking-tight">
              Pace<span className="text-[#FC4C02]">Study.</span>
            </span>
            <span className="text-xs text-zinc-500">
              Track every focus session.
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-zinc-400">
            <Link to="/sessions" className="transition hover:text-white">
              My Sessions
            </Link>
            <Link to="/subjects" className="transition hover:text-white">
              My Subjects
            </Link>
            <Link to="/goals" className="transition hover:text-white">
              My Goals
            </Link>
            <Link to="/this-week" className="transition hover:text-white">
              This Week
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}