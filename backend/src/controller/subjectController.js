import pool from "../config/db.js";

export async function createSubject(req, res) {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ message: "Enter a name" });
    }

    const cleanName = name.trim().toLowerCase();
    const userId = req.session.userId;

    const result = await pool.query(
      `INSERT INTO subjects (user_id, name)
       VALUES ($1, $2)
       RETURNING id, name, color, created_at`,
      [userId, cleanName]
    );

    return res.status(201).json(result.rows[0]);
    
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "Subject already exists" });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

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
    const { name } = req.body;

    if (!Number.isInteger(subjectId) || subjectId < 1 || subjectId > 2147483647) {
      return res.status(400).json({ message: "Invalid id" });
    }

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ message: "Enter a name" });
    }

    const cleanName = name.trim().toLowerCase();

    const result = await pool.query(
      `UPDATE subjects
       SET name = $1
       WHERE id = $2 AND user_id = $3
       RETURNING id, name, color, created_at`,
      [cleanName, subjectId, userId]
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
};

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