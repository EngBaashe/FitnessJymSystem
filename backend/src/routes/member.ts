import { Router } from 'express';
import {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember
} from '../controllers/memberController.js';

const router = Router();

// GET /api/v1/members - Get all members
router.get('/', getMembers);

// GET /api/v1/members/:id - Get member by ID
router.get('/:id', getMemberById);

// POST /api/v1/members - Create new member
router.post('/', createMember);

// PUT /api/v1/members/:id - Update member
router.put('/:id', updateMember);

// DELETE /api/v1/members/:id - Delete member
router.delete('/:id', deleteMember);

export default router;