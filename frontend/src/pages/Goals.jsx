import { useState, useEffect } from "react";
import {
  Target,
  Calendar,
  Pencil,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Flame,
  TrendingUp,
  Plus,
} from "lucide-react";

import { getGoals, setGoal, deleteGoal } from "../services/goalService";

const PERIOD_INFO = {
  daily: {
    code: "01 // DAILY PACE",
    title: "Daily Target",
    unit: "per day",
    presets: [1, 2, 3, 4],
    maxHours: 24,
  },
  weekly: {
    code: "02 // WEEKLY VOLUME",
    title: "Weekly Target",
    unit: "per week",
    presets: [5, 10, 15, 20],
    maxHours: 168,
  },
};

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfWeek() {
  const d = startOfToday();
  const daysSinceMonday = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - daysSinceMonday);
  return d;
}

function daysLeftInWeek() {
  const today = new Date();
  const day = today.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  return day === 0 ? 1 : 8 - day; // Inclusive of today through Sunday
}

function formatMinutes(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

function RadialProgressGauge({ percent, reached, centerLabel, subLabel }) {
  const size = 128;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, percent));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;
  const accentColor = reached ? "#22C55E" : "#FC4C02";

  return (
    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
      {/* Subtle Ambient Glow Behind Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full opacity-25 blur-xl transition-colors duration-500"
        style={{ backgroundColor: accentColor }}
      />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 transform"
      >
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
        />
        {/* Active Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={accentColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>

      {/* Center Readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className={`font-mono text-2xl font-bold tabular-nums tracking-tight ${
            reached ? "text-emerald-400" : "text-white"
          }`}
        >
          {centerLabel}
        </span>
        <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {subLabel}
        </span>
      </div>
    </div>
  );
}

function GoalCard({ period, goal, onSave, onDelete }) {
  const info = PERIOD_INFO[period];

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const showForm = editing || !goal;

  const doneMinutes = goal ? Math.floor(goal.done_seconds / 60) : 0;
  const targetSeconds = goal ? goal.target_minutes * 60 : 0;
  const percent =
    goal && targetSeconds > 0
      ? Math.min(100, (goal.done_seconds / targetSeconds) * 100)
      : 0;
  const reached = goal && targetSeconds > 0 && goal.done_seconds >= targetSeconds;
  const remainingMinutes = goal
    ? Math.max(0, goal.target_minutes - doneMinutes)
    : 0;

  // Weekly pace projection
  const daysLeft = daysLeftInWeek();
  const dailyNeededMinutes =
    period === "weekly" && remainingMinutes > 0
      ? Math.ceil(remainingMinutes / daysLeft)
      : 0;

  function startEdit() {
    setValue(String(Math.round((goal.target_minutes / 60) * 100) / 100));
    setError("");
    setEditing(true);
  }

  function cancelEdit() {
    setEditing(false);
    setValue("");
    setError("");
  }

  async function handleSave(e) {
    e.preventDefault();
    if (busy) return;

    const hours = Number(value);
    const minutes = Math.round(hours * 60);
    if (!Number.isFinite(hours) || minutes < 1 || hours > info.maxHours) {
      setError(`Enter hours, like 1.5 (max ${info.maxHours})`);
      return;
    }

    setBusy(true);
    setError("");
    try {
      await onSave(period, minutes);
      setEditing(false);
      setValue("");
    } catch (err) {
      setError(err.message || "Failed to save goal");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (busy) return;
    const ok = window.confirm(`Remove your ${period} goal?`);
    if (!ok) return;

    setBusy(true);
    setError("");
    try {
      await onDelete(period);
      setEditing(false);
    } catch (err) {
      setError(err.message || "Failed to remove goal");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0F]/85 p-7 backdrop-blur-xl transition-all duration-200 hover:border-white/20">
      {/* Subtle Top Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-3xl"
        style={{
          background: reached
            ? "radial-gradient(circle, #22C55E 0%, transparent 70%)"
            : "radial-gradient(circle, #FC4C02 0%, transparent 70%)",
        }}
      />

      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.07] pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6B2B]">
              {info.code}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
              {info.title}
            </h2>
          </div>

          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
              reached
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-[#FC4C02]/30 bg-[#FC4C02]/10 text-[#FF6B2B]"
            }`}
          >
            {period === "daily" ? (
              <Target className="h-5 w-5" />
            ) : (
              <Calendar className="h-5 w-5" />
            )}
          </div>
        </div>

        {/* Active Goal Telemetry View */}
        {goal && (
          <div className="mt-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <RadialProgressGauge
                percent={percent}
                reached={reached}
                centerLabel={`${Math.floor(percent)}%`}
                subLabel={reached ? "Complete" : "Completed"}
              />

              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                  {reached ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Target Hit</span>
                    </>
                  ) : (
                    <>
                      <Flame className="h-3.5 w-3.5 text-[#FF6B2B]" />
                      <span>{formatMinutes(remainingMinutes)} remaining</span>
                    </>
                  )}
                </div>

                <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  {formatMinutes(doneMinutes)}
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-400">
                  logged of{" "}
                  <span className="font-semibold text-zinc-200">
                    {formatMinutes(goal.target_minutes)}
                  </span>{" "}
                  {info.unit}
                </p>

                {/* Weekly Pacing Insight */}
                {period === "weekly" && !reached && (
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                    <TrendingUp className="h-3.5 w-3.5 text-[#FF6B2B]" />
                    <span>
                      Pace needed:{" "}
                      <strong className="font-mono text-zinc-200">
                        {formatMinutes(dailyNeededMinutes)}/day
                      </strong>{" "}
                      ({daysLeft}d left)
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            {!showForm && (
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                <button
                  type="button"
                  onClick={startEdit}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-[#FC4C02]/50 hover:bg-[#FC4C02]/10 hover:text-white cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  Edit target
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-zinc-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            )}
          </div>
        )}

        {/* Set / Edit Target Form */}
        {showForm && (
          <form
            onSubmit={handleSave}
            className={`${
              goal ? "mt-6 border-t border-white/[0.08] pt-5" : "mt-5"
            }`}
          >
            {!goal && (
              <div className="mb-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4">
                <p className="text-sm text-zinc-300">
                  No {period} target active yet. Choose a preset or enter custom
                  hours {info.unit}.
                </p>
              </div>
            )}

            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Quick Presets
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                Max {info.maxHours}h
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {info.presets.map((p) => {
                const isSelected = Number(value) === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setError("");
                      setValue(String(p));
                    }}
                    disabled={busy}
                    className={`rounded-xl border py-2 font-mono text-xs font-medium transition cursor-pointer disabled:opacity-50 ${
                      isSelected
                        ? "border-[#FC4C02] bg-[#FC4C02]/15 text-[#FF6B2B] shadow-[0_0_15px_rgba(252,76,2,0.15)]"
                        : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {p}h
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <input
                  type="number"
                  step="any"
                  min="0"
                  max={info.maxHours}
                  value={value}
                  onChange={(e) => {
                    setError("");
                    setValue(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && goal) cancelEdit();
                  }}
                  placeholder="Custom hours (e.g. 1.5)"
                  disabled={busy}
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 pr-12 font-mono text-sm text-white placeholder:font-sans placeholder:text-zinc-500 outline-none transition focus:border-[#FC4C02]/60 disabled:opacity-50"
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-zinc-500">
                  hrs
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#08080A] shadow-[0_0_20px_rgba(255,255,255,0.14)] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  {!goal && <Plus className="h-3.5 w-3.5" />}
                  {busy ? "Saving..." : goal ? "Update" : "Set Goal"}
                </button>
                {goal && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    disabled={busy}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white disabled:opacity-45 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 font-mono text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Goals() {
  const [goals, setGoals] = useState({ daily: null, weekly: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function fetchGoals() {
    return getGoals(startOfToday().toISOString(), startOfWeek().toISOString());
  }

  useEffect(() => {
    let cancelled = false;

    fetchGoals()
      .then((data) => {
        if (!cancelled) setGoals(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSave(period, minutes) {
    await setGoal(period, minutes);
    setGoals(await fetchGoals());
  }

  async function handleDelete(period) {
    await deleteGoal(period);
    setGoals(await fetchGoals());
  }

  // Summary badge count
  const activeCount = [goals.daily, goals.weekly].filter(Boolean).length;

  return (
    <div className="relative z-10 min-h-screen text-white font-sans selection:bg-[#FC4C02] selection:text-white">
      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Top Telemetry Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6B2B]">
              Targets &amp; Pacing
            </p>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              My Goals
            </h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-400">
              Set daily and weekly study targets. Completed timer sessions
              automatically count toward your rings as soon as you stop the
              clock.
            </p>
          </div>

          {!loading && !error && (
            <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-white/[0.08] bg-[#0B0B0F]/85 px-4 py-2.5 backdrop-blur-xl sm:self-auto">
              <span
                className={`h-2 w-2 rounded-full ${
                  activeCount > 0
                    ? "bg-[#FC4C02] shadow-[0_0_8px_#FC4C02]"
                    : "bg-zinc-600"
                }`}
              />
              <span className="font-mono text-xs text-zinc-300">
                {activeCount} / 2 Active Targets
              </span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-64 animate-pulse rounded-2xl border border-white/[0.08] bg-[#0B0B0F]/85"
              />
            ))}
          </div>
        ) : error ? (
          <div className="flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 font-mono text-sm text-rose-300">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <GoalCard
              period="daily"
              goal={goals.daily}
              onSave={handleSave}
              onDelete={handleDelete}
            />
            <GoalCard
              period="weekly"
              goal={goals.weekly}
              onSave={handleSave}
              onDelete={handleDelete}
            />
          </div>
        )}
      </div>
    </div>
  );
}