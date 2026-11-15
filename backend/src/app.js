import express from "express";
import dotenv from "dotenv";
import pool from "./config/db.js";
import authRouter from "./routes/authRouter.js";


dotenv.config();

const app = express();
app.use(express.json())

app.use("/auth", authRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});