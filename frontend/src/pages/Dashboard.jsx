import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  Square,
  ArrowUpRight,
  Clock,
  Layers,
  Target,
  Calendar,
  ChevronDown,
  BookOpen,
  Check,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { useStudySession } from "../hooks/useStudySession";

import { GENERAL_COLOR } from "../constants/subjectColors";


function formatTime(totalSecs) {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const pad = (n) => String(n).padStart(2, "0");

    return hrs > 0
      ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
      : `${pad(mins)}:${pad(secs)}`;
  }

  function formatDuration(totalSecs) {
    if (totalSecs < 60) return `${totalSecs}s`;
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  }

export default function Dashboard() {
  const { user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  

  const {
    subjects,
    selectedSubjectId,
    setSelectedSubjectId,
    currentSession,
    isRunning,
    elapsed,
    todayTotal,     
    sessionCount,  
    totalSessions,
    todaySubjects,
    dailyGoalHours,
    busy,
    loading,
    error,
    start,
    stop,
  } = useStudySession();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const displayName =
    user?.username || user?.email?.split("@")[0] || "Learner";

  const initials = displayName.slice(0, 2).toUpperCase();

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);

  const dropdownLabel = isRunning
    ? currentSession.subject_name || "General Study"
    : selectedSubject
      ? selectedSubject.name
      : "General Study";

  const dropdownColor = isRunning
    ? currentSession.subject_color || GENERAL_COLOR
    : selectedSubject
      ? selectedSubject.color
      : GENERAL_COLOR;
  

  return (
    <div className="relative flex min-h-screen flex-col text-white font-sans selection:bg-[#FC4C02] selection:text-white overflow-x-hidden">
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
                    {subjects.length}
                  </p>

                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Subjects
                  </p>
                </div>

                <div className="rounded-xl border border-white/6 bg-white/2 p-3 text-center">
                  <Clock className="mx-auto h-4 w-4 text-[#FF6B2B]" />

                  <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                    {totalSessions}
                  </p>

                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Sessions
                  </p>
                </div>

                <div className="rounded-xl border border-white/6 bg-white/2 p-3 text-center">
                  <Target className="mx-auto h-4 w-4 text-[#FF6B2B]" />

                  <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                    {dailyGoalHours}
                  </p>

                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Hr / Day
                  </p>
                </div>
              </div>
            </div>


            {/* 2. Today's Study Stats Card */}
            <div className="rounded-2xl border border-white/8 bg-[#0B0B0F]/85 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B2B]">
                    Daily Activity
                  </p>

                  <h3 className="mt-1 text-lg font-semibold text-white">
                    Today's Study
                  </h3>
                </div>

                <Calendar className="h-5 w-5 text-[#FF6B2B]" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {/* Sessions Today */}
                <div className="rounded-xl border border-white/6 bg-white/2 p-4">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#FF6B2B]" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Sessions Today
                    </p>
                  </div>

                  <p className="mt-3 font-mono text-2xl font-semibold text-white">
                    {sessionCount}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Completed and active
                  </p>
                </div>

                {/* Total Time Today */}
                <div className="rounded-xl border border-white/6 bg-white/2 p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#FF6B2B]" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Time Studied
                    </p>
                  </div>

                  <p className="mt-3 font-mono text-2xl font-semibold text-white">
                    {formatDuration(todayTotal)}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Total focus time today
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
              <div className="mt-5 space-y-4">
                {loading ? null : todaySubjects.length === 0 ? (
                  <p className="text-sm text-zinc-500">
                    No study time yet today.
                  </p>
                ) : (
                  todaySubjects.slice(0, 5).map((row) => {
                    const percent =
                      todayTotal > 0
                        ? Math.min(100, (row.total_seconds / todayTotal) * 100)
                        : 0;
                    return (
                      <div key={row.subject_id ?? "general"}>
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: row.color || GENERAL_COLOR }}
                            />
                            <span className="truncate font-medium text-zinc-200">
                              {row.name || "General Study"}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-zinc-400">
                            {formatDuration(row.total_seconds)}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${percent}%`,
                              backgroundColor: row.color || GENERAL_COLOR,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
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
                      isRunning
                        ? "bg-[#FC4C02] animate-pulse"
                        : "bg-zinc-600"
                    }`}
                  />

                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    {isRunning
                      ? "Session In Progress"
                      : "Live Focus Stopwatch"}
                  </span>
                </div>

                {/* Current Date Pill */}
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/8 bg-white/3 px-3 py-1.5 font-mono text-xs text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  {todayFormatted}
                </div>
              </div>

              {/* Compact Custom Pill Subject Selector */}
              <div className="mt-6 flex justify-center">
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    disabled={isRunning || busy || loading}
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-200 ${
                      dropdownOpen
                        ? "border-[#FC4C02]/60 bg-[#FC4C02]/10 text-white shadow-[0_0_20px_rgba(252,76,2,0.15)]"
                        : "border-white/10 bg-white/4 text-zinc-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                    } disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer`}
                  >
                    <BookOpen className="h-3.5 w-3.5" style={{ color: dropdownColor }} />
                      <span className="max-w-45 truncate">
                        {dropdownLabel}
                      </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180 text-[#FF6B2B]" : ""
                      }`}
                    />
                  </button>

                  {/* Smooth Floating Popover Menu */}
                  <div
                    className={`absolute left-1/2 top-full z-30 mt-2 w-56 -translate-x-1/2 origin-top rounded-xl border border-white/10 bg-[#121218]/95 p-1.5 shadow-2xl backdrop-blur-xl transition-all duration-150 ${
                      dropdownOpen
                        ? "scale-100 opacity-100 pointer-events-auto"
                        : "scale-95 opacity-0 pointer-events-none"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubjectId(null);
                        setDropdownOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-mono text-xs transition cursor-pointer ${
                        !selectedSubjectId
                          ? "bg-[#FC4C02]/15 text-[#FF6B2B] font-medium"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: GENERAL_COLOR }}
                        />
                        General Study
                      </span>
                      {!selectedSubjectId && (
                        <Check className="h-3.5 w-3.5 text-[#FF6B2B]" />
                      )}
                    </button>

                    {subjects.length > 0 && (
                      <div className="my-1 border-t border-white/6" />
                    )}

                    <div className="max-h-48 overflow-y-auto space-y-0.5">
                      {subjects.map((subject) => {
                        const isSelected = selectedSubjectId === subject.id;
                        return (
                          <button
                            key={subject.id}
                            type="button"
                            onClick={() => {
                              setSelectedSubjectId(subject.id);
                              setDropdownOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-mono text-xs transition cursor-pointer ${
                              isSelected
                                ? "bg-[#FC4C02]/15 text-[#FF6B2B] font-medium"
                                : "text-zinc-300 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: subject.color }}
                              />
                              <span className="truncate">{subject.name}</span>
                            </span>
                            {isSelected && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#FF6B2B]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {!loading && subjects.length === 0 && (
                      <Link
                        to="/subjects"
                        onClick={() => setDropdownOpen(false)}
                        className="mt-1 flex w-full items-center rounded-lg border-t border-white/6 px-3 py-2 font-mono text-xs text-[#FF6B2B] transition hover:bg-white/5 hover:text-white"
                      >
                        + Add a subject
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Big Tabular Timer Display (00:00) + Start / Stop Controls */}
              <div className="py-10 text-center">
                <div className="font-mono text-6xl font-bold tracking-tight text-white sm:text-7xl">
                  {formatTime(elapsed)}
                </div>

                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                  {elapsed >= 3600 ? "HRS : MIN : SEC" : "MIN : SEC"}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/8 bg-white/3 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                  <span className="uppercase tracking-widest text-zinc-500">
                    Today
                  </span>
                  <span className="font-semibold text-white">
                    {formatDuration(todayTotal)}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={start}
                    disabled={isRunning || busy || loading}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[#08080A] shadow-[0_0_25px_rgba(255,255,255,0.16)] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-[#08080A]" />
                    {busy ? "Please wait..." : "Start"}
                  </button>

                  <button
                    type="button"
                    onClick={stop}
                    disabled={!isRunning || busy || loading}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FC4C02]/40 bg-[#FC4C02]/15 px-7 py-3 text-sm font-semibold text-[#FF6B2B] transition hover:bg-[#FC4C02]/25 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <Square className="h-4 w-4 fill-[#FF6B2B]" />
                    Stop
                  </button>
                </div>

                {/* Error Message */}
                {error && (
                  <p className="mt-5 text-sm font-mono text-red-400">
                    {error}
                  </p>
                )}
              </div>
            </div>

            {/* Below Timer: Clean Empty Slot Ready for Next Feature */}
            <div className="flex min-h-65 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0B0B0F]/50 p-8 text-center backdrop-blur-md">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                Session Feed &amp; Daily Log Slot
              </p>

              <p className="mt-2 max-w-md text-sm text-zinc-400">
                Reserved for your upcoming active session logger, subject
                tagger, or recent activity stream.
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
            <Link to="/allsession" className="transition hover:text-white">
              My Sessions
            </Link>

            <Link to="/subjects" className="transition hover:text-white">
              My Subjects
            </Link>

            <Link to="/goals" className="transition hover:text-white">
              My Goals
            </Link>

            {/*<Link to="/progress" className="transition hover:text-white">
              Progress
            </Link> */}
            
          </div>
        </div>
      </footer>
    </div>
  );
}