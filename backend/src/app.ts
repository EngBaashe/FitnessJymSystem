import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import memberRoutes from "./routes/members";
import paymentRoutes from "./routes/payments";
import attendanceRoutes from "./routes/attendance";
import dashboardRoutes from "./routes/dashboard";
import trainerRoutes from "./routes/trainerRoutes";


dotenv.config();

const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/members", memberRoutes);
app.use("/api/v1/payments", paymentRoutes);
app.use("/api/v1/attendance", attendanceRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/trainers", trainerRoutes);
// health
app.get("/", (req, res) => res.send("Gym API Running"));

export default app;
