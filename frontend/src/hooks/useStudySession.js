import { useEffect, useState } from "react";
import { getSubjects } from "../services/subjectService";
import {
  getCurrentSession,
  startSession,
  stopSession,
  getTodaySummary,
} from "../services/sessionService";
import { getGoals } from "../services/goalService";

const EMPTY_TODAY = {
  session_count: 0,
  total_seconds: 0,
  total_sessions: 0,
  by_subject: [],
};

// Aaj subah 12:00 AM, user ke apne time zone mein
function startOfTodayMs() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function fetchToday() {
  return getTodaySummary(new Date(startOfTodayMs()).toISOString());
}

// Sirf daily goal chahiye, isliye week wali date ka farak nahi padta
function fetchDailyGoal() {
  const from = new Date(startOfTodayMs()).toISOString();
  return getGoals(from, from)
    .then((goals) => goals.daily)
    .catch(() => null); // goals fail ho to dashboard na tootey
}

// Kisi subject ke total mein seconds jodna (row na ho to nayi row banana)
function addToSubjects(rows, subjectId, name, color, seconds) {
  if (seconds <= 0) return rows;
  const idx = rows.findIndex((r) => r.subject_id === subjectId);
  if (idx === -1) {
    return [
      ...rows,
      { subject_id: subjectId, name, color, total_seconds: seconds },
    ];
  }
  return rows.map((r, i) =>
    i === idx ? { ...r, total_seconds: r.total_seconds + seconds } : r
  );
}

export function useStudySession() {
  const [subjects, setSubjects] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [today, setToday] = useState(EMPTY_TODAY);
  const [dailyGoal, setDailyGoal] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const isRunning = currentSession !== null;

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getSubjects(),
      getCurrentSession(),
      fetchToday(),
      fetchDailyGoal(),
    ])
      .then(([subs, session, summary, goal]) => {
        if (cancelled) return;
        setSubjects(subs);
        setCurrentSession(session);
        setToday(summary);
        setDailyGoal(goal);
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

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const startedAtMs = isRunning
    ? new Date(currentSession.started_at).getTime()
    : 0;

  // Poora chalta session (stopwatch ke liye)
  const elapsed = isRunning
    ? Math.max(0, Math.floor((now - startedAtMs) / 1000))
    : 0;

  // Chalte session ka sirf aaj wala hissa (raat 12 ke paar gaya ho to)
  const liveSeconds = isRunning
    ? Math.max(
        0,
        Math.floor((now - Math.max(startedAtMs, startOfTodayMs())) / 1000)
      )
    : 0;

  const startedToday = isRunning && startedAtMs >= startOfTodayMs();

  // Dashboard par dikhne wali values: backend ka total + chalta session
  const todayTotal = today.total_seconds + liveSeconds;
  const sessionCount = today.session_count + (startedToday ? 1 : 0);
  const totalSessions = today.total_sessions + (isRunning ? 1 : 0);

  // Daily goal hours mein (target_minutes / 60), goal na ho to 0
  const dailyGoalHours = dailyGoal
    ? Math.round((dailyGoal.target_minutes / 60) * 100) / 100
    : 0;

  const todaySubjects = (
    isRunning
      ? addToSubjects(
          today.by_subject,
          currentSession.subject_id,
          currentSession.subject_name,
          currentSession.subject_color,
          liveSeconds
        )
      : today.by_subject
  )
    .slice()
    .sort((a, b) => b.total_seconds - a.total_seconds);

  async function sync() {
    setCurrentSession(await getCurrentSession());
  }

  async function refreshToday() {
    try {
      setToday(await fetchToday());
    } catch (err) {
      setError(err.message);
    }
  }

  async function start() {
    if (busy || isRunning) return;
    setBusy(true);
    setError("");
    try {
      const created = await startSession(selectedSubjectId);
      const subject = subjects.find((s) => s.id === created.subject_id);
      setCurrentSession({
        ...created,
        subject_name: subject ? subject.name : null,
        subject_color: subject ? subject.color : null,
      });
    } catch (err) {
      if (err.message === "A session is already running") {
        try {
          await sync();
        } catch (syncErr) {
          setError(syncErr.message);
        }
      } else {
        setError(err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  async function stop() {
    if (busy || !isRunning) return;
    setBusy(true);
    setError("");

    // Stop se pehle hi yaad rakh lo, kyunki baad mein currentSession null ho jaayega
    const finished = currentSession;
    const finishedSeconds = liveSeconds;
    const finishedStartedToday = startedToday;

    try {
      await stopSession();
      setCurrentSession(null);
      // Total ko turant update karo, taaki beech mein dip na dikhe
      setToday((prev) => ({
        session_count: prev.session_count + (finishedStartedToday ? 1 : 0),
        total_seconds: prev.total_seconds + finishedSeconds,
        total_sessions: prev.total_sessions + 1,
        by_subject: addToSubjects(
          prev.by_subject,
          finished.subject_id,
          finished.subject_name,
          finished.subject_color,
          finishedSeconds
        ),
      }));
      // Peeche se server ka asli total le aao, chhota farak ho to sahi ho jaaye
      refreshToday();
    } catch (err) {
      if (err.message === "No running session") {
        setCurrentSession(null);
        refreshToday();
      } else {
        setError(err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  return {
    subjects,
    selectedSubjectId,
    setSelectedSubjectId,
    currentSession,
    isRunning,
    elapsed,
    todayTotal,
    sessionCount,
    totalSessions,
    dailyGoalHours,
    todaySubjects,
    busy,
    loading,
    error,
    start,
    stop,
  };
}