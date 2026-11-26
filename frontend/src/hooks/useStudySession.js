import { useEffect, useState } from "react";
import { getSubjects } from "../services/subjectService";
import {
  getCurrentSession,
  startSession,
  stopSession,
} from "../services/sessionService";

export function useStudySession() {
  const [subjects, setSubjects] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const isRunning = currentSession !== null;

  useEffect(() => {
    let cancelled = false;
    Promise.all([getSubjects(), getCurrentSession()])
      .then(([subs, session]) => {
        if (cancelled) return;
        setSubjects(subs);
        setCurrentSession(session);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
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

  const elapsed = isRunning
    ? Math.max(
        0,
        Math.floor((now - new Date(currentSession.started_at).getTime()) / 1000)
      )
    : 0;

  async function sync() {
    setCurrentSession(await getCurrentSession());
  }

  async function start() {
    if (busy || isRunning) return;
    setBusy(true);
    setError("");
    try {
      await startSession(selectedSubjectId);
    } catch (err) {
      if (err.message !== "A session is already running") setError(err.message);
    }
    try {
      await sync();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function stop() {
    if (busy || !isRunning) return;
    setBusy(true);
    setError("");
    try {
      await stopSession();
    } catch (err) {
      if (err.message !== "No running session") setError(err.message);
    }
    try {
      await sync();
    } catch (err) {
      setError(err.message);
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
    busy,
    error,
    start,
    stop,
  };
}