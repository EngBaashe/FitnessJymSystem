import { Router } from 'express';
import {
  getEquipment,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  deleteEquipment
} from '../controllers/equipmentController.js';

const router = Router();

// GET /api/v1/equipment - Get all equipment
router.get('/', getEquipment);

// GET /api/v1/equipment/:id - Get equipment by ID
router.get('/:id', getEquipmentById);

// POST /api/v1/equipment - Create new equipment
router.post('/', createEquipment);

// PUT /api/v1/equipment/:id - Update equipment
router.put('/:id', updateEquipment);

// DELETE /api/v1/equipment/:id - Delete equipment
router.delete('/:id', deleteEquipment);

export default router;