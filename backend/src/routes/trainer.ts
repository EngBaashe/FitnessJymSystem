import { Router } from 'express';
import {
  getTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer
} from '../controllers/trainerController.js';

const router = Router();

// GET /api/v1/trainers - Get all trainers
router.get('/', getTrainers);

// GET /api/v1/trainers/:id - Get trainer by ID
router.get('/:id', getTrainerById);

// POST /api/v1/trainers - Create new trainer
router.post('/', createTrainer);

// PUT /api/v1/trainers/:id - Update trainer
router.put('/:id', updateTrainer);

// DELETE /api/v1/trainers/:id - Delete trainer
router.delete('/:id', deleteTrainer);

export default router;