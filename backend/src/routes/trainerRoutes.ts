import { Router } from "express";
import { 
  getAllTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
  assignTrainer,
  removeAssignment
} from "../controllers/trainerController";

const router = Router();

router.get("/", getAllTrainers);
router.post("/", createTrainer);
router.put("/:id", updateTrainer);
router.delete("/:id", deleteTrainer);

// Assign trainer <-> member
router.post("/assign", assignTrainer);
router.put("/unassign/:id", removeAssignment);

export default router;
