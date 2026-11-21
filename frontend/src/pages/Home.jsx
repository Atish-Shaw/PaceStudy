import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  Timer,
  Users,
  BarChart3,
  Heart,
  CheckCircle2,
  Sparkles,
  Clock,
  Layers,
  Activity,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import BackgroundGlow from '../components/BackgroundGlow';

const SAMPLE_ACTIVITIES = [
  {
    id: 1,
    user: 'Aarav Mehta',
    handle: '@aarav.dev',
    avatar: 'AM',
    club: 'Algorithms Track',
    title: 'Dynamic Programming & Graph Traversals',
    subject: 'Algorithms',
    duration: '02h 45m',
    focusScore: '96%',
    splits: [
      { label: 'Theory', pct: 35, color: 'bg-[#FC4C02]' },
      { label: 'Practice Problems', pct: 65, color: 'bg-amber-400' },
    ],
    kudos: 42,
    timeAgo: 'Sample session',
  },
  {
    id: 2,
    user: 'Sanya Kapoor',
    handle: '@sanya.sys',
    avatar: 'SK',
    club: 'Systems Track',
    title: 'Raft Consensus & Replication Logs',
    subject: 'System Design',
    duration: '01h 50m',
    focusScore: '94%',
    splits: [
      { label: 'Paper Reading', pct: 50, color: 'bg-[#FC4C02]' },
      { label: 'Architecture Notes', pct: 50, color: 'bg-orange-300' },
    ],
    kudos: 29,
    timeAgo: 'Sample session',
  },
  {
    id: 3,
    user: 'Rohan Verma',
    handle: '@rohan.os',
    avatar: 'RV',
    club: 'Core CS Track',
    title: 'Virtual Memory Paging & TLB Flush',
    subject: 'Operating Systems',
    duration: '03h 10m',
    focusScore: '98%',
    splits: [
      { label: 'C Implementation', pct: 70, color: 'bg-[#FC4C02]' },
      { label: 'Debugging', pct: 30, color: 'bg-rose-400' },
    ],
    kudos: 64,
    timeAgo: 'Sample session',
  },
];

const SUBJECT_FILTERS = ['All', 'Algorithms', 'System Design', 'Operating Systems'];

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [kudosMap, setKudosMap] = useState({});

  const filteredActivities =
    selectedSubject === 'All'
      ? SAMPLE_ACTIVITIES
      : SAMPLE_ACTIVITIES.filter((item) => item.subject === selectedSubject);

  const toggleKudos = (id) => {
    setKudosMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="relative min-h-screen bg-[#08080A] text-white selection:bg-[#FC4C02] selection:text-white overflow-x-hidden">
      <BackgroundGlow />
      <Navbar />

      {/* Architectural Hairline Bento Grid Backdrop + Bottom-Left Terracotta Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -bottom-48 -left-48 h-[680px] w-[780px] rounded-full opacity-85 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle at 30% 70%, #FF6B2B 0%, #EA4C10 38%, #9A2B09 68%, transparent 100%)',
          }}
        />
        <div className="mx-auto grid h-full max-w-7xl grid-cols-1 border-x border-white/[0.06] md:grid-cols-3">
          <div className="border-b border-white/[0.06] md:border-b-0 md:border-r" />
          <div className="border-b border-white/[0.06] md:border-b-0 md:border-r" />
          <div />
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10">
        {/* HERO BENTO SECTION */}
        <section className="mx-auto max-w-7xl px-6 pt-28 pb-16">
          <div className="grid grid-cols-1 border border-white/[0.08] bg-white/[0.01] backdrop-blur-[2px] md:grid-cols-12">
            {/* Left Filler Bento Tile — Product Telemetry Spec */}
            <div className="hidden border-r border-white/[0.08] p-8 md:col-span-2 md:flex md:flex-col md:justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                01 // PRECISION
              </span>
            </div>

            {/* Center Primary Hero Tile */}
            <div className="px-6 py-16 text-center md:col-span-8 md:px-14 md:py-20">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FC4C02] animate-pulse" />
                Your personal study performance tracker
              </div>

              <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
                The smart way to track and pace your study
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Log every focus session by subject, analyze your daily splits, and
                turn solo study hours into visible momentum.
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

            {/* Right Filler Bento Tile — Target Pace Spec */}
            <div className="hidden border-l border-white/[0.08] p-8 md:col-span-2 md:flex md:flex-col md:justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                02 // PACING
              </span>
            </div>

            {/* Second Row: Product Philosophy Callout (Replaces unverified testimonial) */}
            <div className="border-t border-white/[0.08] px-6 py-10 text-center md:col-span-12">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF6B2B]">
                The Core Loop
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Built for learners who treat deep work like training. Start a timer,
                tag your subjects, review your splits, and build an unbroken daily streak.
              </p>
            </div>

            {/* Third Row: Core Capabilities Strip (Replaces fake club logos) */}
            <div className="border-t border-white/[0.08] bg-black/25 px-6 py-7 md:col-span-12">
              <p className="text-center text-xs font-medium text-zinc-400">
                Everything included in your personal study log
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 text-zinc-300/90">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Clock className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  LIVE STOPWATCH
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Layers className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  SUBJECT SPLITS
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Flame className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  DAILY STREAKS
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Activity className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  FOCUS METRICS
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider">
                  <Users className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  STUDY CLUBS
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SAMPLE ACTIVITY FEED PREVIEW */}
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
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-white text-[#08080A]'
                        : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {subject}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {filteredActivities.map((item) => {
              const liked = !!kudosMap[item.id];
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D0D11]/90 p-6 backdrop-blur-md transition hover:border-white/20"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] font-mono text-xs font-semibold text-white">
                          {item.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{item.user}</p>
                          <p className="text-[11px] text-zinc-500">
                            {item.club} · {item.timeAgo}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-md border border-[#FC4C02]/30 bg-[#FC4C02]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FF6B2B]">
                        {item.subject}
                      </span>
                    </div>

                    {/* Session Title */}
                    <h3 className="mt-5 text-base font-semibold text-white">
                      {item.title}
                    </h3>

                    {/* Telemetry Metrics */}
                    <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/[0.06] py-3.5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Duration
                        </p>
                        <p className="mt-0.5 font-mono text-lg font-semibold text-white">
                          {item.duration}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Focus Efficiency
                        </p>
                        <p className="mt-0.5 font-mono text-lg font-semibold text-emerald-400">
                          {item.focusScore}
                        </p>
                      </div>
                    </div>

                    {/* Subject Sub-Topic Split Bar */}
                    <div className="mt-4">
                      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        {item.splits.map((split) => (
                          <div
                            key={split.label}
                            style={{ width: `${split.pct}%` }}
                            className={split.color}
                          />
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400">
                        {item.splits.map((split) => (
                          <span key={split.label}>
                            {split.label} ({split.pct}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Kudos Footer */}
                  <div className="mt-5 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => toggleKudos(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        liked
                          ? 'border-[#FC4C02]/50 bg-[#FC4C02]/15 text-[#FF6B2B]'
                          : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${liked ? 'fill-[#FC4C02] text-[#FC4C02]' : ''}`}
                      />
                      <span>{item.kudos + (liked ? 1 : 0)} Kudos</span>
                    </button>

                    <Link
                      to="/signup"
                      className="text-xs font-medium text-zinc-400 transition hover:text-white"
                    >
                      Start logging →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* BENTO FEATURE GRID */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2B]">
              Why PaceStudy
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Built like an athlete’s training log.
            </h2>
          </div>

          <div className="grid grid-cols-1 border border-white/[0.08] bg-[#0B0B0E]/80 md:grid-cols-2 lg:grid-cols-4">
            <FeatureBentoCard
              icon={<Timer className="h-5 w-5 text-[#FF6B2B]" />}
              tag="01"
              title="Subject Split Timers"
              description="Switch subjects mid-session without losing momentum. Track exact time spent across DSA, OS, or revision."
            />
            <FeatureBentoCard
              icon={<Flame className="h-5 w-5 text-[#FF6B2B]" />}
              tag="02"
              title="Consistency Heatmaps"
              description="Visualize your daily study streaks and weekly volume targets with crisp contribution heatmaps."
            />
            <FeatureBentoCard
              icon={<Users className="h-5 w-5 text-[#FF6B2B]" />}
              tag="03"
              title="Study Clubs & Kudos"
              description="Follow classmates, compare weekly leaderboards, and send kudos when someone finishes a deep block."
            />
            <FeatureBentoCard
              icon={<BarChart3 className="h-5 w-5 text-[#FF6B2B]" />}
              tag="04"
              title="Pace Analytics"
              description="Spot your peak focus hours and balance weak subjects before exam week arrives."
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
                background: 'radial-gradient(circle, #FF6B2B 0%, #9A2B09 60%, transparent 100%)',
              }}
            />

            <div className="relative z-10 mx-auto max-w-xl">
              <div className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-[#FF6B2B]" />
                Free forever for individual students
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to log your first session?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Create your free PaceStudy profile in seconds and start tracking every
                hour you invest in yourself.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#08080A] transition hover:bg-zinc-200"
                >
                  Create free account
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
                  Unlimited subject tags
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
                  Live Pomodoro &amp; stopwatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" />
                  Peer study clubs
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