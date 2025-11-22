import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import memberRoutes from "./routes/member.js";
import trainerRoutes from "./routes/trainer.js";
import equipmentRoutes from "./routes/equipment.js";
import programRoutes from "./routes/program.js";
import classRoutes from "./routes/class.js";

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/members", memberRoutes);
app.use("/api/v1/trainers", trainerRoutes);
app.use("/api/v1/equipment", equipmentRoutes);
app.use("/api/v1/programs", programRoutes);
app.use("/api/v1/classes", classRoutes);
// health
app.get("/", (req, res) => res.send("Gym API Running"));

export default app;
