import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pool from "./config/db.js";
import authRouter from "./routes/authRouter.js";
import subjectRouter from "./routes/subjectRouter.js";
import sessionRouter from "./routes/sessionRouter.js";
import goalRouter from "./routes/goalRouter.js";
 
dotenv.config();
const app = express();
 
app.set("trust proxy", 1);
 
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
 
app.use(express.json());
 
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
 
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
 
const PgStore = connectPgSimple(session);
 
app.use(
  session({
    store: new PgStore({ pool: pool, tableName: "session" }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);
 
app.use("/auth", authRouter);
app.use("/subjects", subjectRouter);
app.use("/sessions", sessionRouter);
app.use("/goals", goalRouter);
 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
 