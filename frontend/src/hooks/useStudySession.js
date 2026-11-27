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
  const [loading, setLoading] = useState(true);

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
        const created = await startSession(selectedSubjectId);
        const subject = subjects.find((s) => s.id === created.subject_id);
        setCurrentSession({
          ...created,
          subject_name: subject ? subject.name : null,
        });
      } catch (err) {
        if (err.message === "A session is already running") {
          // server ke hisaab se timer already chal raha hai, to uski asli state le lo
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
    try {
      await stopSession();
      setCurrentSession(null);
    } catch (err) {
      if (err.message === "No running session") {
        setCurrentSession(null);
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
    busy,
    loading,
    error,
    start,
    stop,
  };
}