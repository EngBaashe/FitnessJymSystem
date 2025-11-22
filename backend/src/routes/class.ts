import { Router } from 'express';
import {
  getClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass
} from '../controllers/classController.js';
import verifyAdmin from '../middleware/verifyAdmin.js';

const router = Router();

// GET /api/v1/classes - Get all classes
router.get('/', getClasses);

// GET /api/v1/classes/:id - Get class by ID
router.get('/:id', getClassById);

// POST /api/v1/classes - Create new class
router.post('/', verifyAdmin, createClass);

// PUT /api/v1/classes/:id - Update class
router.put('/:id', verifyAdmin, updateClass);

// DELETE /api/v1/classes/:id - Delete class
router.delete('/:id', verifyAdmin, deleteClass);

export default router;