
import { useEffect, useState } from "react";
import { allSession } from "../services/sessionService";

const PAGE_SIZE = 10;

export function useSessionHistory() {
  const [sessions, setSessions] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalStudySeconds, setTotalStudySeconds] = useState(0);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const hasMore = page < totalPages;

  // Fetch sessions from backend
  async function loadSessions(pageToLoad = 1, isInitial = false) {
    try {
      if (isInitial) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      setError("");

      const data = await allSession(pageToLoad, PAGE_SIZE);

      const newSessions = data.sessions || [];

      // First page replaces existing data.
      // Next pages append to existing data.
      setSessions((prev) =>
        isInitial ? newSessions : [...prev, ...newSessions]
      );

      setTotalCount(data.total || 0);
      setTotalPages(data.totalPages || 0);
      setPage(pageToLoad);

    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load sessions");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  async function refreshHistory() {
  try {
    const data = await allSession(1, PAGE_SIZE);

    setTotalCount(data.total || 0);
    setTotalStudySeconds(data.totalSeconds || 0);
  } catch (err) {
    setError(err.message || "Failed to refresh session count");
  }
}

  // Initial fetch
  useEffect(() => {
    loadSessions(1, true);
  }, []);

  // Load next page
  async function loadMore() {
    if (loadingMore || loading || !hasMore) return;

    await loadSessions(page + 1);
  }

  // Return to the first page
  function showLess() {
    if (loadingMore || loading || page === 1) return;

    setSessions((prev) => prev.slice(0, PAGE_SIZE));
    setPage(1);
  }

  // Calculate study time across all fetched sessions
  const loadedStudySeconds = sessions.reduce((total, session) => {
    if (!session.started_at || !session.ended_at) return total;

    const start = new Date(session.started_at).getTime();
    const end = new Date(session.ended_at).getTime();

    return total + Math.max(0, Math.floor((end - start) / 1000));
  }, 0);

  return {
    sessions,
    totalCount,
    totalStudySeconds,
    loadedStudySeconds,
    refreshHistory,
    page,
    totalPages,
    hasMore,
    loading,
    loadingMore,
    error,
    loadMore,
    showLess,
  };
}
