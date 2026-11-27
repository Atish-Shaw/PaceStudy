import pool from "../config/db.js";

export async function startSession(req, res) {
  try {
    const userId = req.session.userId;
    const { subject_id } = req.body;

    const hasSubject = subject_id !== undefined && subject_id !== null;

    if (hasSubject) {
      if (!Number.isInteger(subject_id) || subject_id < 1 || subject_id > 2147483647) {
        return res.status(400).json({ message: "Invalid id" });
      }

      const subject = await pool.query(
        `SELECT id FROM subjects WHERE id = $1 AND user_id = $2`,
        [subject_id, userId]
      );

      if (subject.rowCount === 0) {
        return res.status(404).json({ message: "Subject not found" });
      }
    }

    const result = await pool.query(
      `INSERT INTO sessions (user_id, subject_id)
       VALUES ($1, $2)
       RETURNING id, subject_id, started_at, ended_at`,
      [userId, hasSubject ? subject_id : null]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "A session is already running" });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

export async function stopSession(req, res) {
  try {
    const userId = req.session.userId;
    const { notes } = req.body;

    const cleanNotes =
      typeof notes === "string" && notes.trim() ? notes.trim() : null;

    const result = await pool.query(
      `UPDATE sessions
       SET ended_at = now(), notes = $2
       WHERE user_id = $1 AND ended_at IS NULL
       RETURNING id, subject_id, started_at, ended_at, notes`,
      [userId, cleanNotes]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "No running session" });
    }

    return res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

export async function getCurrentSession(req, res){
    try{
        const userId = req.session.userId;
        const result = await pool.query(
        `SELECT s.id, s.subject_id, s.started_at, s.ended_at,
                sub.name AS subject_name
        FROM sessions s
        LEFT JOIN subjects sub ON sub.id = s.subject_id
        WHERE s.user_id = $1 AND s.ended_at IS NULL
        LIMIT 1`,
        [userId]
        );
    
        const activeSession = result.rows[0] || null;

        return res.status(200).json(activeSession);
        
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Something went wrong"});
    }
}

export async function getTodaySummary(req, res) {
  try {
    const userId = req.session.userId;

    const from = new Date(req.query.from);
    if (!req.query.from || Number.isNaN(from.getTime())) {
      return res.status(400).json({ message: "Invalid from date" });
    }
    const fromIso = from.toISOString();

    const [totals, bySubject] = await Promise.all([
      pool.query(
        `SELECT
           COUNT(*) FILTER (WHERE started_at >= $2::timestamptz)::int AS session_count,
           COALESCE(
             FLOOR(SUM(
               EXTRACT(EPOCH FROM (ended_at - GREATEST(started_at, $2::timestamptz)))
             )),
             0
           )::int AS total_seconds
         FROM sessions
         WHERE user_id = $1
           AND ended_at IS NOT NULL
           AND ended_at > $2::timestamptz`,
        [userId, fromIso]
      ),
      pool.query(
        `SELECT
           s.subject_id,
           sub.name,
           COALESCE(
             FLOOR(SUM(
               EXTRACT(EPOCH FROM (s.ended_at - GREATEST(s.started_at, $2::timestamptz)))
             )),
             0
           )::int AS total_seconds
         FROM sessions s
         LEFT JOIN subjects sub ON sub.id = s.subject_id
         WHERE s.user_id = $1
           AND s.ended_at IS NOT NULL
           AND s.ended_at > $2::timestamptz
         GROUP BY s.subject_id, sub.name
         ORDER BY total_seconds DESC`,
        [userId, fromIso]
      ),
    ]);

    return res.json({
      ...totals.rows[0],
      by_subject: bySubject.rows,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}




export async function allSession(req, res) {
  try {
    const userId = req.session.userId;

    // 1. Get pagination values
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const offset = (page - 1) * limit;

    // 2. Execute all three queries simultaneously
    const [countResult, durationResult, result] = await Promise.all([
      // Total completed sessions
      pool.query(
        `SELECT COUNT(*)::int AS total
         FROM sessions
         WHERE user_id = $1
           AND ended_at IS NOT NULL`,
        [userId]
      ),

      // Total study duration across all completed sessions
      pool.query(
        `SELECT
           COALESCE(
             FLOOR(
               SUM(EXTRACT(EPOCH FROM (ended_at - started_at)))
             ),
             0
           )::bigint AS total_seconds
         FROM sessions
         WHERE user_id = $1
           AND ended_at IS NOT NULL`,
        [userId]
      ),

      // Get sessions for the requested page
      pool.query(
        `SELECT
           s.id,
           s.notes,
           s.started_at,
           s.ended_at,
           s.subject_id,
           sub.name AS subject_name
         FROM sessions s
         LEFT JOIN subjects sub
           ON s.subject_id = sub.id
         WHERE s.user_id = $1
           AND s.ended_at IS NOT NULL
         ORDER BY s.started_at DESC, s.id DESC
         LIMIT $2 OFFSET $3`,
        [userId, limit, offset]
      ),
    ]);

    // 3. Extract results
    const total = countResult.rows[0].total;

    const totalSeconds = Number(
      durationResult.rows[0].total_seconds
    );

    // 4. Send response
    return res.status(200).json({
      sessions: result.rows,
      total,
      totalSeconds,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
}
