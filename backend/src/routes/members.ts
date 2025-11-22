import express from "express";
import verifyAdmin from "../middleware/verifyAdmin";
import { getMembers, createMember, updateMember, deleteMember, blockMember } from "../controllers/memberController";
const router = express.Router();

router.get("/", verifyAdmin, getMembers);
router.post("/", verifyAdmin, createMember);
router.put("/:id", verifyAdmin, updateMember);
router.delete("/:id", verifyAdmin, deleteMember);
router.patch("/:id/block", verifyAdmin, blockMember);

export default router;
