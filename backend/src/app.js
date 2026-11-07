import express from "express";
import dotenv from "dotenv";
import pool from "./config/db.js";


dotenv.config();

const app = express();
app.use(express.json())

app.get("/health", (req,res)=>{
    res.json({
        status:"ok"
    });
});

app.get("/health/db", async (req,res)=>{
    try{
        const result = await pool.query('SELECT NOW()');
        res.json({
            status:"ok",
            time:result.rows[0].now
        });
    }
    catch (err){
        console.error("Database health check failed", err.message);
        res.status(500).json({status:'error', message:"Database connection failed"});
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});