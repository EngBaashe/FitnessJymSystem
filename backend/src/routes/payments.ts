import express from "express";
import verifyAdmin from "../middleware/verifyAdmin";
import { getAllPayments, createPayment, updatePaymentStatus } from "../controllers/paymentController";

const router = express.Router();

router.get("/", verifyAdmin, getAllPayments);
router.post("/", verifyAdmin, createPayment);
router.patch("/:id/status", verifyAdmin, updatePaymentStatus);

export default router;