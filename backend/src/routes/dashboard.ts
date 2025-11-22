import express from "express";
import verifyAdmin from "../middleware/verifyAdmin";
import { dashboardStats } from "../controllers/dashboardController";
const router = express.Router();
router.get("/", verifyAdmin, dashboardStats);
export default router;
