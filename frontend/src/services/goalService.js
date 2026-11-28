import { api } from "./api";

export const getGoals = (dayFrom, weekFrom) =>
  api(
    `/goals?dayFrom=${encodeURIComponent(dayFrom)}&weekFrom=${encodeURIComponent(weekFrom)}`
  );

export const setGoal = (period, targetMinutes) =>
  api(`/goals/${period}`, {
    method: "PUT",
    body: JSON.stringify({ target_minutes: targetMinutes }),
  });

export const deleteGoal = (period) =>
  api(`/goals/${period}`, {
    method: "DELETE",
  });