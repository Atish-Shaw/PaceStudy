import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


pool.on("error", (err) => {
  console.error("Unexpected database pool error:", err.message);
});

export default pool;