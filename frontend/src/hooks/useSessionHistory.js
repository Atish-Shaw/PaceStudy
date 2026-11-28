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

            setSessions((prev) =>
                isInitial ? newSessions : [...prev, ...newSessions]
            );

            setTotalCount(data.total || 0);
            setTotalStudySeconds(data.totalSeconds || 0);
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

    useEffect(() => {
    loadSessions(1, true);
    }, []);

    async function loadMore() {
    if (loadingMore || loading || !hasMore) return;

    await loadSessions(page + 1);
    }

    function showLess() {
    if (loadingMore || loading || page === 1) return;

    setSessions((prev) => prev.slice(0, PAGE_SIZE));
    setPage(1);
    }

    return {
    sessions,
    totalCount,
    totalStudySeconds,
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
