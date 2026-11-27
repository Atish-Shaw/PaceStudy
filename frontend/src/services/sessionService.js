import { api } from "./api";

export const getCurrentSession = () => api("/sessions/current");

export const startSession = (subjectId) =>
  api("/sessions", {
    method: "POST",
    body: JSON.stringify({ subject_id: subjectId }),
  });

export const stopSession = (notes) =>
  api("/sessions/stop", {
    method: "PATCH",
    body: JSON.stringify({ notes }),
  });

export const getTodaySummary = (from) =>
  api(`/sessions/today?from=${encodeURIComponent(from)}`);


export const allSession = (page = 1, limit = 10) =>
  api(`/sessions/allsession?page=${page}&limit=${limit}`);