import pool from "../config/db.js";

const PERIODS = ["daily", "weekly"];
// Sensible upper limits: 24h per day, 168h per week
const MAX_MINUTES = { daily: 1440, weekly: 10080 };

function parseDate(value) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

// GET /goals?dayFrom=...&weekFrom=...
// Returns { daily: {target_minutes, done_seconds} | null, weekly: ... | null }
export async function getGoals(req, res) {
  try {
    const userId = req.session.userId;

    const dayFrom = parseDate(req.query.dayFrom);
    const weekFrom = parseDate(req.query.weekFrom);
    if (!dayFrom || !weekFrom) {
      return res.status(400).json({ message: "Invalid date" });
    }

    const [goalRows, progress] = await Promise.all([
      pool.query(
        `SELECT period, target_minutes
         FROM goals
         WHERE user_id = $1`,
        [userId]
      ),
      pool.query(
        `SELECT
           COALESCE(
             FLOOR(SUM(
               EXTRACT(EPOCH FROM (ended_at - GREATEST(started_at, $2::timestamptz)))
             ) FILTER (WHERE ended_at > $2::timestamptz)),
             0
           )::int AS day_seconds,
           COALESCE(
             FLOOR(SUM(
               EXTRACT(EPOCH FROM (ended_at - GREATEST(started_at, $3::timestamptz)))
             ) FILTER (WHERE ended_at > $3::timestamptz)),
             0
           )::int AS week_seconds
         FROM sessions
         WHERE user_id = $1
           AND ended_at IS NOT NULL`,
        [userId, dayFrom, weekFrom]
      ),
    ]);

    const { day_seconds, week_seconds } = progress.rows[0];
    const goals = { daily: null, weekly: null };

    for (const row of goalRows.rows) {
      goals[row.period] = {
        target_minutes: row.target_minutes,
        done_seconds: row.period === "daily" ? day_seconds : week_seconds,
      };
    }

    return res.status(200).json(goals);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

// PUT /goals/:period   body: { target_minutes }
// Creates the goal, or updates it if one already exists (one per period per user)
export async function setGoal(req, res) {
  try {
    const userId = req.session.userId;
    const { period } = req.params;
    const { target_minutes } = req.body;

    if (!PERIODS.includes(period)) {
      return res.status(400).json({ message: "Invalid period" });
    }

    if (
      !Number.isInteger(target_minutes) ||
      target_minutes < 1 ||
      target_minutes > MAX_MINUTES[period]
    ) {
      return res.status(400).json({
        message: `Enter minutes between 1 and ${MAX_MINUTES[period]}`,
      });
    }

    const result = await pool.query(
      `INSERT INTO goals (user_id, period, target_minutes)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, period)
       DO UPDATE SET target_minutes = EXCLUDED.target_minutes
       RETURNING period, target_minutes`,
      [userId, period, target_minutes]
    );

    return res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

// DELETE /goals/:period
export async function deleteGoal(req, res) {
  try {
    const userId = req.session.userId;
    const { period } = req.params;

    if (!PERIODS.includes(period)) {
      return res.status(400).json({ message: "Invalid period" });
    }

    const result = await pool.query(
      `DELETE FROM goals
       WHERE user_id = $1 AND period = $2`,
      [userId, period]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Goal not found" });
    }

    return res.status(200).json({ message: "Goal deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}