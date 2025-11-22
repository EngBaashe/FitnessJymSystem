import { Router } from 'express';
import {
  getPrograms,
  getProgramById,
  createProgram,
  updateProgram,
  deleteProgram
} from '../controllers/programController.js';
import verifyAdmin from '../middleware/verifyAdmin.js';

const router = Router();

// GET /api/v1/programs - Get all programs
router.get('/', getPrograms);

// GET /api/v1/programs/:id - Get program by ID
router.get('/:id', getProgramById);

// POST /api/v1/programs - Create new program
router.post('/', verifyAdmin, createProgram);

// PUT /api/v1/programs/:id - Update program
router.put('/:id', verifyAdmin, updateProgram);

// DELETE /api/v1/programs/:id - Delete program
router.delete('/:id', verifyAdmin, deleteProgram);

export default router;