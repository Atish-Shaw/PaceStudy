import pool from "../config/db.js";
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export async function createSubject(req, res) {
  try {
    const { name, color } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ message: "Enter a name" });
    }

    const hasColor = color !== undefined && color !== null;
    if (hasColor && (typeof color !== "string" || !HEX_COLOR.test(color))) {
      return res.status(400).json({ message: "Invalid color" });
    }

    const cleanName = name.trim().toLowerCase();
    const userId = req.session.userId;

    const result = await pool.query(
      `INSERT INTO subjects (user_id, name, color)
       VALUES ($1, $2, COALESCE($3::text, '#FFFFFF'))
       RETURNING id, name, color, created_at`,
      [userId, cleanName, hasColor ? color : null]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "Subject already exists" });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

export async function getSubjects(req, res) {
  try {
    const userId = req.session.userId;

    const result = await pool.query(
      `SELECT id, name, color, created_at
       FROM subjects
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    return res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};


export async function updateSubject(req, res) {
  try {
    const userId = req.session.userId;
    const subjectId = Number(req.params.id);
    const { name, color } = req.body;

    if (!Number.isInteger(subjectId) || subjectId < 1 || subjectId > 2147483647) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const hasName = name !== undefined;
    const hasColor = color !== undefined;

    if (!hasName && !hasColor) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    let cleanName = null;
    if (hasName) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ message: "Enter a name" });
      }
      cleanName = name.trim().toLowerCase();
    }

    if (hasColor && (typeof color !== "string" || !HEX_COLOR.test(color))) {
      return res.status(400).json({ message: "Invalid color" });
    }

    const result = await pool.query(
      `UPDATE subjects
       SET name  = COALESCE($1::text, name),
           color = COALESCE($2::text, color)
       WHERE id = $3 AND user_id = $4
       RETURNING id, name, color, created_at`,
      [cleanName, hasColor ? color : null, subjectId, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Subject not found" });
    }

    return res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "Subject already exists" });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

export async function deleteSubject(req, res) {
  try {
    const userId = req.session.userId;
    const subjectId = Number(req.params.id);

    if (!Number.isInteger(subjectId) || subjectId < 1 || subjectId > 2147483647) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const result = await pool.query(
      `DELETE FROM subjects
       WHERE id = $1 AND user_id = $2`,
      [subjectId, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Subject not found" });
    }

    return res.status(200).json({ message: "Subject deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

