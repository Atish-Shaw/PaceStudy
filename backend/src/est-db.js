import pool from './config/db.js';

const result = await pool.query('SELECT now()');
console.log(result.rows);

await pool.end();