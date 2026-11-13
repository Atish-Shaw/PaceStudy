import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import pool from "./config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrationsPath = path.join(__dirname, "../migrations");

async function applyMigration(filename) {
  const sql = await fs.readFile(path.join(migrationsPath, filename), "utf8");

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(sql);
    await client.query(
      "INSERT INTO schema_migrations (filename) VALUES ($1)",
      [filename]
    );
    await client.query("COMMIT");
    console.log(`Applied ${filename}`);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename   TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `);

    const result = await pool.query("SELECT filename FROM schema_migrations");
    const appliedFiles = result.rows.map((row) => row.filename);

    const files = await fs.readdir(migrationsPath);
    const sqlFiles = files.filter((f) => f.endsWith(".sql")).sort();

    const pendingFiles = sqlFiles.filter((f) => !appliedFiles.includes(f));

    if (pendingFiles.length === 0) {
      console.log("No pending migrations.");
      return;
    }

    console.log("Pending migrations:", pendingFiles);

    for (const file of pendingFiles) {
      await applyMigration(file);
    }

    console.log("All migrations applied.");
  } catch (err) {
    console.error("Migration failed:", err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();