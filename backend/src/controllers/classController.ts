import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

// Get all class schedules
export const getClasses = async (req: Request, res: Response) => {
  try {
    const classes = await prisma.classSchedule.findMany({
      include: {
        trainer: {
          select: {
            id: true,
            fullName: true,
            specialty: true
          }
        }
      },
      orderBy: [
        { dayOfWeek: 'asc' },
        { startTime: 'asc' }
      ]
    });
    res.json(classes);
  } catch (error) {
    console.error('Error fetching classes:', error);
    res.status(500).json({ error: 'Failed to fetch classes' });
  }
};

// Get class by ID
export const getClassById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const classSchedule = await prisma.classSchedule.findUnique({
      where: { id: parseInt(id) },
      include: {
        trainer: {
          select: {
            id: true,
            fullName: true,
            specialty: true
          }
        }
      }
    });
    if (!classSchedule) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json(classSchedule);
  } catch (error) {
    console.error('Error fetching class:', error);
    res.status(500).json({ error: 'Failed to fetch class' });
  }
};

// Create new class
export const createClass = async (req: Request, res: Response) => {
  try {
    const {
      name,
      description,
      trainerId,
      dayOfWeek,
      startTime,
      endTime,
      room,
      capacity,
      status
    } = req.body;

    // Validate trainer exists and is a trainer
    const trainer = await prisma.user.findUnique({
      where: { id: trainerId, role: 'TRAINER' }
    });
    if (!trainer) {
      return res.status(400).json({ error: 'Invalid trainer selected' });
    }

    const classSchedule = await prisma.classSchedule.create({
      data: {
        name,
        description,
        trainerId,
        dayOfWeek: parseInt(dayOfWeek),
        startTime,
        endTime,
        room,
        capacity: capacity ? parseInt(capacity) : 20,
        status: status || 'Active'
      },
      include: {
        trainer: {
          select: {
            id: true,
            fullName: true,
            specialty: true
          }
        }
      }
    });
    res.status(201).json(classSchedule);
  } catch (error) {
    console.error('Error creating class:', error);
    res.status(500).json({ error: 'Failed to create class' });
  }
};

// Update class
export const updateClass = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      trainerId,
      dayOfWeek,
      startTime,
      endTime,
      room,
      capacity,
      status
    } = req.body;

    // Validate trainer exists and is a trainer
    if (trainerId) {
      const trainer = await prisma.user.findUnique({
        where: { id: trainerId, role: 'TRAINER' }
      });
      if (!trainer) {
        return res.status(400).json({ error: 'Invalid trainer selected' });
      }
    }

    const classSchedule = await prisma.classSchedule.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description,
        trainerId,
        dayOfWeek: dayOfWeek !== undefined ? parseInt(dayOfWeek) : undefined,
        startTime,
        endTime,
        room,
        capacity: capacity ? parseInt(capacity) : undefined,
        status
      },
      include: {
        trainer: {
          select: {
            id: true,
            fullName: true,
            specialty: true
          }
        }
      }
    });
    res.json(classSchedule);
  } catch (error) {
    console.error('Error updating class:', error);
    res.status(500).json({ error: 'Failed to update class' });
  }
};

// Delete class
export const deleteClass = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.classSchedule.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    console.error('Error deleting class:', error);
    res.status(500).json({ error: 'Failed to delete class' });
  }
};