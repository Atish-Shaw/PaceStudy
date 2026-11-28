import { useMemo, useState } from "react";
import {
  Clock,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Loader2,
  Flame,
  FileText,
  Filter,
} from "lucide-react";

import { useSessionHistory } from "../hooks/useSessionHistory";

import { GENERAL_COLOR } from "../constants/subjectColors";

const subjectColor = (session) => session.subject_color || GENERAL_COLOR;


export default function Session() {
  const {
    sessions,
    totalCount,
    totalStudySeconds,
    page,
    hasMore,
    loading,
    loadingMore,
    error,
    loadMore,
    showLess,
  } = useSessionHistory();

  const [selectedSubject, setSelectedSubject] = useState("ALL");

  function getDuration(startedAt, endedAt) {
    if (!endedAt) return "Active";

    const seconds = Math.max(
      0,
      Math.floor((new Date(endedAt) - new Date(startedAt)) / 1000)
    );

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m`;

    return `${seconds}s`;
  }

  function formatTimeRange(startedAt, endedAt) {
    const start = new Date(startedAt).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (!endedAt) return `${start} – Now`;

    const end = new Date(endedAt).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return `${start} – ${end}`;
  }

  function getDayLabel(dateString) {
    const date = new Date(dateString);
    const today = new Date();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";

    return date.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  // Unique subjects from loaded sessions for instant filtering
  const subjects = useMemo(() => {
    const names = new Set(
      sessions.map((s) => s.subject_name || "General Study")
    );

    return ["ALL", ...Array.from(names)];
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    if (selectedSubject === "ALL") return sessions;

    return sessions.filter(
      (s) => (s.subject_name || "General Study") === selectedSubject
    );
  }, [sessions, selectedSubject]);

  // Group sessions by calendar day
  const groupedSessions = useMemo(() => {
    const groups = [];
    const map = new Map();

    filteredSessions.forEach((session) => {
      const label = getDayLabel(session.started_at);

      if (!map.has(label)) {
        const group = { label, items: [], daySeconds: 0 };
        map.set(label, group);
        groups.push(group);
      }

      const group = map.get(label);
      group.items.push(session);

      if (session.ended_at) {
        group.daySeconds += Math.max(
          0,
          Math.floor(
            (new Date(session.ended_at) -
              new Date(session.started_at)) /
              1000
          )
        );
      }
    });

    return groups;
  }, [filteredSessions]);


  const effectiveSeconds = totalStudySeconds;
  const effectiveCount = totalCount;

  const totalHours = Math.floor(effectiveSeconds / 3600);
  const totalMinutes = Math.floor((effectiveSeconds % 3600) / 60);

  if (loading) {
    return (
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 space-y-8 animate-pulse">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/[0.08]">
          <div className="space-y-2.5">
            <div className="h-3.5 w-28 bg-white/[0.06] rounded" />
            <div className="h-9 w-52 bg-white/[0.08] rounded-xl" />
          </div>
          <div className="h-16 w-64 bg-[#0B0B0F]/85 border border-white/[0.08] rounded-2xl" />
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-24 bg-[#0B0B0F]/85 border border-white/[0.08] rounded-2xl"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-2xl p-6 text-center font-mono text-sm">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-6 py-8 md:py-12 space-y-8 text-white font-sans selection:bg-[#FC4C02] selection:text-white">
      {/* Top Bar: Telemetry Header + Metric Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-1.5">
            Study Sessions
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Your focus history &amp; daily momentum
          </p>
        </div>

        {/* High-Contrast Glass Metric Pill */}
        <div className="inline-flex items-center divide-x divide-white/[0.08] bg-[#0B0B0F]/85 backdrop-blur-xl border border-white/[0.08] rounded-2xl px-2 py-3 self-start md:self-auto shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <div className="px-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-[#FC4C02]/30 bg-[#FC4C02]/10 text-[#FF6B2B] flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Sessions
              </p>
              <p className="font-mono text-lg font-bold text-white tabular-nums leading-tight mt-0.5">
                {effectiveCount}
              </p>
            </div>
          </div>

          <div className="px-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-[#FC4C02]/30 bg-[#FC4C02]/10 text-[#FF6B2B] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Total Focus
              </p>
              <p className="font-mono text-lg font-bold text-white tabular-nums leading-tight mt-0.5">
                {totalHours}h {totalMinutes}m
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Filter Pills */}
      {sessions.length > 0 && subjects.length > 2 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <Filter className="w-4 h-4 text-zinc-400 shrink-0 mr-1" />

          {subjects.map((sub) => {
            const active = selectedSubject === sub;

            return (
              <button
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-white text-[#08080A] font-semibold shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                    : "bg-white/[0.03] text-zinc-300 hover:text-white hover:border-white/25 hover:bg-white/[0.07] border border-white/10"
                }`}
              >
                {sub === "ALL" ? "All Subjects" : sub}
              </button>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {sessions.length === 0 ? (
        <div className="py-20 px-6 text-center bg-[#0B0B0F]/85 backdrop-blur-xl border border-dashed border-white/10 rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-[#FC4C02]/10 border border-[#FC4C02]/30 flex items-center justify-center text-[#FF6B2B] mx-auto mb-4">
            <BookOpen className="w-5 h-5" />
          </div>

          <h3 className="text-lg font-semibold text-white">
            No sessions logged yet
          </h3>

          <p className="text-zinc-400 text-sm mt-1.5 max-w-sm mx-auto">
            Complete a timer session on your dashboard and your timeline will
            appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-9">
          {groupedSessions.map((group) => {
            const dayHrs = Math.floor(group.daySeconds / 3600);
            const dayMins = Math.floor((group.daySeconds % 3600) / 60);

            return (
              <section key={group.label} className="space-y-3.5">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FC4C02] shadow-[0_0_8px_#FC4C02]" />
                    <h2 className="text-base font-semibold text-white">
                      {group.label}
                    </h2>
                  </div>

                  <span className="font-mono text-xs font-medium text-zinc-300 bg-[#0B0B0F]/85 backdrop-blur-md border border-white/[0.08] px-3 py-1 rounded-lg tabular-nums">
                    {dayHrs > 0
                      ? `${dayHrs}h ${dayMins}m`
                      : `${dayMins}m`}{" "}
                    total
                  </span>
                </div>

                <div className="relative pl-4 sm:pl-6 border-l border-white/10 space-y-3.5 ml-1">
                  {group.items.map((session) => (
                    <div
                      key={session.id}
                      className="group relative bg-[#0B0B0F]/85 hover:bg-[#111117]/95 backdrop-blur-xl border border-white/[0.08] hover:border-[#FC4C02]/45 rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-200"
                    >
                      <span className="hidden sm:block absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-[#08080A] border-2 border-zinc-500 group-hover:border-[#FC4C02] group-hover:shadow-[0_0_8px_#FC4C02] transition-all" />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-2.5 min-w-0">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span
                              className="font-mono text-xs font-medium px-2.5 py-1 rounded-md border"
                              style={{
                                color: subjectColor(session),
                                backgroundColor: `${subjectColor(session)}1A`,
                                borderColor: `${subjectColor(session)}4D`,
                              }}
                            >
                              {session.subject_name || "General Study"}
                            </span>

                            <span className="font-mono text-xs text-zinc-400 tabular-nums">
                              {formatTimeRange(
                                session.started_at,
                                session.ended_at
                              )}
                            </span>
                          </div>

                          {session.notes ? (
                            <p className="text-zinc-200 text-sm leading-relaxed flex items-start gap-2">
                              <FileText className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">
                                {session.notes}
                              </span>
                            </p>
                          ) : (
                            <p className="text-zinc-500 text-xs italic">
                              No session notes
                            </p>
                          )}
                        </div>

                        <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-center shrink-0 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-white/[0.06]">
                          <span className="font-mono text-xl font-bold text-white tabular-nums tracking-tight group-hover:text-[#FF6B2B] transition-colors">
                            {getDuration(
                              session.started_at,
                              session.ended_at
                            )}
                          </span>

                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            duration
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          {/* Pagination Controls */}
          <div className="pt-3 flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {hasMore && (
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-[#08080A] bg-white hover:bg-zinc-200 shadow-[0_0_25px_rgba(255,255,255,0.14)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Loading sessions...
                    </>
                  ) : (
                    <>
                      <span>Load older sessions</span>
                      <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              )}

              {page > 1 && (
                <button
                  onClick={showLess}
                  disabled={loadingMore}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] hover:text-white border border-white/10 hover:border-white/25 disabled:opacity-50 transition-all duration-200 cursor-pointer"
                >
                  <span>Show less</span>
                  <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              )}
            </div>

            <p className="font-mono text-xs text-zinc-500 tabular-nums">
              Showing {sessions.length} of {effectiveCount} sessions
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
