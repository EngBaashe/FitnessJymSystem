import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

// Get all workout programs
export const getPrograms = async (req: Request, res: Response) => {
  try {
    const programs = await prisma.workoutProgram.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(programs);
  } catch (error) {
    console.error('Error fetching programs:', error);
    res.status(500).json({ error: 'Failed to fetch programs' });
  }
};

// Get program by ID
export const getProgramById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const program = await prisma.workoutProgram.findUnique({
      where: { id: parseInt(id) }
    });
    if (!program) {
      return res.status(404).json({ error: 'Program not found' });
    }
    res.json(program);
  } catch (error) {
    console.error('Error fetching program:', error);
    res.status(500).json({ error: 'Failed to fetch program' });
  }
};

// Create new program
export const createProgram = async (req: Request, res: Response) => {
  try {
    const {
      name,
      description,
      level,
      duration,
      category,
      exercises
    } = req.body;

    const program = await prisma.workoutProgram.create({
      data: {
        name,
        description,
        level,
        duration,
        category,
        exercises
      }
    });
    res.status(201).json(program);
  } catch (error) {
    console.error('Error creating program:', error);
    res.status(500).json({ error: 'Failed to create program' });
  }
};

// Update program
export const updateProgram = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      level,
      duration,
      category,
      exercises
    } = req.body;

    const program = await prisma.workoutProgram.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description,
        level,
        duration,
        category,
        exercises
      }
    });
    res.json(program);
  } catch (error) {
    console.error('Error updating program:', error);
    res.status(500).json({ error: 'Failed to update program' });
  }
};

// Delete program
export const deleteProgram = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.workoutProgram.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Program deleted successfully' });
  } catch (error) {
    console.error('Error deleting program:', error);
    res.status(500).json({ error: 'Failed to delete program' });
  }
};