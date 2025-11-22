import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

// Get all trainers
export const getTrainers = async (req: Request, res: Response) => {
  try {
    const trainers = await prisma.user.findMany({
      where: { role: 'TRAINER' },
      orderBy: { createdAt: 'desc' }
    });
    res.json(trainers);
  } catch (error) {
    console.error('Error fetching trainers:', error);
    res.status(500).json({ error: 'Failed to fetch trainers' });
  }
};

// Get trainer by ID
export const getTrainerById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const trainer = await prisma.user.findUnique({
      where: { id: parseInt(id), role: 'TRAINER' }
    });
    if (!trainer) {
      return res.status(404).json({ error: 'Trainer not found' });
    }
    res.json(trainer);
  } catch (error) {
    console.error('Error fetching trainer:', error);
    res.status(500).json({ error: 'Failed to fetch trainer' });
  }
};

// Create new trainer
export const createTrainer = async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      phoneNumber,
      gender,
      branch,
      specialty,
      schedule,
      status,
      profileImage
    } = req.body;

    // Generate a unique email for the trainer since email is required and unique
    const email = `trainer_${Date.now()}@gym.com`;

    const trainer = await prisma.user.create({
      data: {
        email,
        fullName,
        phoneNumber,
        gender,
        branch,
        specialty,
        schedule,
        status: status || 'Active',
        role: 'TRAINER',
        createdBy: req.body.createdBy,
        profileImage
      }
    });
    res.status(201).json(trainer);
  } catch (error) {
    console.error('Error creating trainer:', error);
    res.status(500).json({ error: 'Failed to create trainer' });
  }
};

// Update trainer
export const updateTrainer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      fullName,
      phoneNumber,
      gender,
      branch,
      specialty,
      schedule,
      status,
      profileImage
    } = req.body;

    const trainer = await prisma.user.update({
      where: { id: parseInt(id), role: 'TRAINER' },
      data: {
        fullName,
        phoneNumber,
        gender,
        branch,
        specialty,
        schedule,
        status,
        profileImage
      }
    });
    res.json(trainer);
  } catch (error) {
    console.error('Error updating trainer:', error);
    res.status(500).json({ error: 'Failed to update trainer' });
  }
};

// Delete trainer
export const deleteTrainer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: parseInt(id), role: 'TRAINER' }
    });
    res.json({ message: 'Trainer deleted successfully' });
  } catch (error) {
    console.error('Error deleting trainer:', error);
    res.status(500).json({ error: 'Failed to delete trainer' });
  }
};