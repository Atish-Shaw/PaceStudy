import bcrypt from "bcrypt";
import pool from "../config/db.js";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
    }

    const cleanEmail = email.trim().toLowerCase();
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, created_at`,
      [username, cleanEmail, hashedPassword]
    );

    const user = result.rows[0];
    return res.status(201).json(user);
  } catch (err) {
    if (err.code === "23505") {
      if (err.constraint === "users_email_key") {
        return res.status(409).json({ message: "Email already registered" });
      }
      if (err.constraint === "users_username_key") {
        return res.status(409).json({ message: "Username already taken" });
      }
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}