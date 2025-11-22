import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { Prisma } from '@prisma/client'; // Import Prisma to handle specific errors

// Helper function to parse ID and check for NaN
const parseId = (id: string, res: Response, resourceName: string) => {
  const parsedId = parseInt(id, 10);
  if (isNaN(parsedId)) {
    // We return a response here but the calling function must return this result.
    res.status(400).json({ error: `Invalid ${resourceName} ID format` });
    return null;
  }
  return parsedId;
};

// --- GET All Classes ---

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

// --- GET Class by ID ---

export const getClassById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const classId = parseId(id, res, 'class');
    if (classId === null) return; // Exit if ID is invalid

    const classSchedule = await prisma.classSchedule.findUnique({
      where: { id: classId }, // Use the validated ID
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

// --- CREATE New Class ---

export const createClass = async (req: Request, res: Response) => {
  try {
    const {
      name,
      description,
      trainerId: trainerIdString, // Rename for clarity
      dayOfWeek: dayOfWeekString, // Rename for clarity
      startTime,
      endTime,
      room,
      capacity: capacityString, // Rename for clarity
      status
    } = req.body;

    // 1. Validation and Parsing
    const trainerId = parseInt(trainerIdString, 10);
    const dayOfWeek = parseInt(dayOfWeekString, 10);
    const capacity = capacityString ? parseInt(capacityString, 10) : 20;

    if (isNaN(trainerId) || isNaN(dayOfWeek) || isNaN(capacity)) {
      return res.status(400).json({ error: 'Invalid data provided for trainerId, dayOfWeek, or capacity.' });
    }

    // 2. Validate trainer exists and is a 'TRAINER'
    const trainer = await prisma.user.findUnique({
      where: { id: trainerId, role: 'TRAINER' }
    });
    if (!trainer) {
      return res.status(400).json({ error: 'Invalid or non-trainer ID selected for trainer.' });
    }

    // 3. Create Class
    const classSchedule = await prisma.classSchedule.create({
      data: {
        name,
        description,
        trainerId, // Use the parsed ID
        dayOfWeek, // Use the parsed number
        startTime,
        endTime,
        room,
        capacity, // Use the parsed number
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

// --- UPDATE Class ---

export const updateClass = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const classId = parseId(id, res, 'class');
    if (classId === null) return; // Exit if ID is invalid

    const {
      name,
      description,
      trainerId: trainerIdString,
      dayOfWeek: dayOfWeekString,
      startTime,
      endTime,
      room,
      capacity: capacityString,
      status
    } = req.body;

    const data: Prisma.ClassScheduleUpdateInput = {};

    // 1. Handle Trainer ID update with validation
    if (trainerIdString !== undefined) {
      const parsedTrainerId = parseInt(trainerIdString, 10);
      if (isNaN(parsedTrainerId)) {
        return res.status(400).json({ error: 'Invalid trainer ID format.' });
      }

      const trainer = await prisma.user.findUnique({
        where: { id: parsedTrainerId, role: 'TRAINER' }
      });
      if (!trainer) {
        return res.status(400).json({ error: 'Invalid or non-trainer ID selected.' });
      }
      data.trainerId = parsedTrainerId;
    }

    // 2. Handle other fields with parsing
    if (dayOfWeekString !== undefined) {
      const parsedDayOfWeek = parseInt(dayOfWeekString, 10);
      if (isNaN(parsedDayOfWeek)) {
        return res.status(400).json({ error: 'Invalid dayOfWeek format.' });
      }
      data.dayOfWeek = parsedDayOfWeek;
    }

    if (capacityString !== undefined) {
      const parsedCapacity = parseInt(capacityString, 10);
      if (isNaN(parsedCapacity)) {
        return res.status(400).json({ error: 'Invalid capacity format.' });
      }
      data.capacity = parsedCapacity;
    }

    // Assign simple string/optional fields
    if (name !== undefined) data.name = name;
    if (description !== undefined) data.description = description;
    if (startTime !== undefined) data.startTime = startTime;
    if (endTime !== undefined) data.endTime = endTime;
    if (room !== undefined) data.room = room;
    if (status !== undefined) data.status = status;

    // 3. Update Class
    const classSchedule = await prisma.classSchedule.update({
      where: { id: classId },
      data: data,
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
    // Handle Prisma's P2025 error code for "Record not found"
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.status(500).json({ error: 'Failed to update class' });
  }
};

// --- DELETE Class ---

export const deleteClass = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const classId = parseId(id, res, 'class');
    if (classId === null) return; // Exit if ID is invalid

    await prisma.classSchedule.delete({
      where: { id: classId }
    });

    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    console.error('Error deleting class:', error);
    // Handle Prisma's P2025 error code for "Record not found"
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.status(500).json({ error: 'Failed to delete class' });
  }
};