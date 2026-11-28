import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Timer,
  BookOpen,
  Target,
  History,
  CheckCircle2,
  Sparkles,
  Clock,
  Layers,
  FileText,
} from "lucide-react";

const SAMPLE_SESSIONS = [
  {
    id: 1,
    subject: "Algorithms",
    color: "#FC4C02",
    timeRange: "09:15 AM – 11:40 AM",
    duration: "2h 25m",
    day: "Today",
    notes: "Solved 4 dynamic programming problems on trees and bitmasking.",
  },
  {
    id: 2,
    subject: "System Design",
    color: "#38BDF8",
    timeRange: "02:00 PM – 03:35 PM",
    duration: "1h 35m",
    day: "Today",
    notes: "Read notes on consistent hashing, replication lag, and quorum reads.",
  },
  {
    id: 3,
    subject: "Operating Systems",
    color: "#A855F7",
    timeRange: "06:10 PM – 08:00 PM",
    duration: "1h 50m",
    day: "Yesterday",
    notes: "Revised virtual memory page tables, TLB caching, and context switching.",
  },
];

const SUBJECT_FILTERS = ["All", "Algorithms", "System Design", "Operating Systems"];

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState("All");

  const filteredSessions =
    selectedSubject === "All"
      ? SAMPLE_SESSIONS
      : SAMPLE_SESSIONS.filter((item) => item.subject === selectedSubject);

  return (
    <div className="relative min-h-screen text-white selection:bg-[#FC4C02] selection:text-white overflow-x-hidden">
      {/* Main Content */}
      <main className="relative z-10">
        {/* HERO BENTO SECTION */}
        <section className="mx-auto max-w-7xl px-6 pt-28 pb-16">
          <div className="grid grid-cols-1 border border-white/[0.08] bg-white/[0.01] backdrop-blur-[2px] md:grid-cols-12">
            {/* Left Filler Bento Tile */}
            <div className="hidden border-r border-white/[0.08] p-8 md:col-span-2 md:flex md:flex-col md:justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                01 // FOCUS
              </span>
            </div>

            {/* Center Primary Hero Tile */}
            <div className="px-6 py-16 text-center md:col-span-8 md:px-14 md:py-20">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FC4C02] animate-pulse" />
                Your personal study tracker
              </div>

              <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
                Make your study time{" "}
                <span className="text-[#FF6B2B]">count.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                PaceStudy helps you track study sessions, organize subjects, set
                study goals, and keep a clear record of the time you invest in
                learning.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#08080A] shadow-[0_0_30px_rgba(255,255,255,0.18)] transition hover:bg-zinc-200"
                >
                  Get started for free
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.07]"
                >
                  Log in
                </Link>
              </div>
            </div>

            {/* Right Filler Bento Tile */}
            <div className="hidden border-l border-white/[0.08] p-8 md:col-span-2 md:flex md:flex-col md:justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                02 // PACING
              </span>
            </div>

            {/* Second Row: Product Philosophy Callout */}
            <div className="border-t border-white/[0.08] px-6 py-10 text-center md:col-span-12">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF6B2B]">
                The Core Loop
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Keep your workflow simple: start a study timer, organize what
                you learn by subject, work toward your daily and weekly targets,
                and review your recorded sessions.
              </p>
            </div>

            {/* Third Row: Core Capabilities Strip */}
            <div className="border-t border-white/[0.08] bg-black/25 px-6 py-7 md:col-span-12">
              <p className="text-center text-xs font-medium text-zinc-400">
                Everything included in your personal study space
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 text-zinc-300/90">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Clock className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  STUDY TIMER
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Layers className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  YOUR SUBJECTS
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Target className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  DAILY &amp; WEEKLY GOALS
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <History className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  SESSION HISTORY
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SAMPLE SESSION LOG PREVIEW */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2B]">
                  Interactive Preview
                </p>
                <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  SAMPLE DATA
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                See how your logged sessions will look.
              </h2>
            </div>

            {/* Subject Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {SUBJECT_FILTERS.map((subject) => {
                const active = selectedSubject === subject;
                return (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => setSelectedSubject(subject)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-white text-[#08080A]"
                        : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {subject}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {filteredSessions.map((session) => (
              <article
                key={session.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D0D11]/90 p-6 backdrop-blur-md transition hover:border-white/20"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium"
                      style={{
                        borderColor: `${session.color}40`,
                        backgroundColor: `${session.color}18`,
                        color: session.color,
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: session.color }}
                      />
                      {session.subject}
                    </span>

                    <span className="font-mono text-[11px] text-zinc-500">
                      {session.day}
                    </span>
                  </div>

                  {/* Time Range */}
                  <p className="mt-4 font-mono text-xs text-zinc-400 tabular-nums">
                    {session.timeRange}
                  </p>

                  {/* Notes */}
                  <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-zinc-200">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    <span>{session.notes}</span>
                  </p>
                </div>

                {/* Duration Footer */}
                <div className="mt-6 flex items-baseline justify-between border-t border-white/[0.06] pt-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Duration
                    </p>
                    <p className="mt-0.5 font-mono text-lg font-semibold text-white tabular-nums">
                      {session.duration}
                    </p>
                  </div>

                  <Link
                    to="/signup"
                    className="text-xs font-medium text-zinc-400 transition hover:text-white"
                  >
                    Start logging →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* BENTO FEATURE GRID */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2B]">
              What you can do
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Everything you need to manage your study routine.
            </h2>
          </div>

          <div className="grid grid-cols-1 border border-white/[0.08] bg-[#0B0B0E]/80 md:grid-cols-2 lg:grid-cols-4">
            <FeatureBentoCard
              icon={<Timer className="h-5 w-5 text-[#FF6B2B]" />}
              tag="01"
              title="Track study sessions"
              description="Start and stop a study timer to record the time you spend learning."
            />
            <FeatureBentoCard
              icon={<BookOpen className="h-5 w-5 text-[#FF6B2B]" />}
              tag="02"
              title="Organize your subjects"
              description="Create your own subjects and keep your study sessions organized."
            />
            <FeatureBentoCard
              icon={<Target className="h-5 w-5 text-[#FF6B2B]" />}
              tag="03"
              title="Set study goals"
              description="Choose daily and weekly study targets and keep your effort on track."
            />
            <FeatureBentoCard
              icon={<History className="h-5 w-5 text-[#FF6B2B]" />}
              tag="04"
              title="Review your sessions"
              description="Look back at your recorded sessions and see how much time you have studied."
            />
          </div>
        </section>

        {/* BOTTOM CONVERSION BANNER */}
        <section className="mx-auto max-w-7xl px-6 pt-6 pb-24">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D12] px-8 py-14 text-center sm:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full opacity-55 blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, #FF6B2B 0%, #9A2B09 60%, transparent 100%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-xl">
              <div className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-[#FF6B2B]" />
                Start at your own pace
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to make your study time count?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Create an account, set your goals, and start recording your
                study sessions.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#08080A] transition hover:bg-zinc-200"
                >
                  Create your account
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                >
                  Sign in
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
                  Personal study records
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
                  Live study timer
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
                  Daily and weekly goals
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function FeatureBentoCard({ icon, tag, title, description }) {
  return (
    <div className="border-b border-white/[0.08] p-7 transition hover:bg-white/[0.02] md:odd:border-r lg:border-b-0 lg:not-last:border-r">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
          {icon}
        </div>
        <span className="font-mono text-xs text-zinc-600">{tag}</span>
      </div>

      <h3 className="mt-6 text-base font-semibold text-white">{title}</h3>

      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
        {description}
      </p>
    </div>
  );
}