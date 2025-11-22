import express from "express";
import verifyAdmin from "../middleware/verifyAdmin";
import { getTodayAttendance, createAttendance } from "../controllers/attendanceController";
const router = express.Router();

router.get("/today", verifyAdmin, getTodayAttendance);
router.post("/", verifyAdmin, createAttendance);

export default router;
