import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
// health
app.get("/", (req, res) => res.send("Gym API Running"));

export default app;
