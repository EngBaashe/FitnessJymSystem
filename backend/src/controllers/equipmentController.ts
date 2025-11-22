import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

// Get all equipment
export const getEquipment = async (req: Request, res: Response) => {
  try {
    const equipment = await prisma.equipment.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(equipment);
  } catch (error) {
    console.error('Error fetching equipment:', error);
    res.status(500).json({ error: 'Failed to fetch equipment' });
  }
};

// Get equipment by ID
export const getEquipmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const equipment = await prisma.equipment.findUnique({
      where: { id: parseInt(id) }
    });
    if (!equipment) {
      return res.status(404).json({ error: 'Equipment not found' });
    }
    res.json(equipment);
  } catch (error) {
    console.error('Error fetching equipment:', error);
    res.status(500).json({ error: 'Failed to fetch equipment' });
  }
};

// Create new equipment
export const createEquipment = async (req: Request, res: Response) => {
  try {
    const { name, zone, description, quantity, status } = req.body;
    const equipment = await prisma.equipment.create({
      data: {
        name,
        zone,
        description,
        quantity: quantity ? parseInt(quantity) : 1,
        status: status || 'Available'
      }
    });
    res.status(201).json(equipment);
  } catch (error) {
    console.error('Error creating equipment:', error);
    res.status(500).json({ error: 'Failed to create equipment' });
  }
};

// Update equipment
export const updateEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, zone, description, quantity, status } = req.body;
    const equipment = await prisma.equipment.update({
      where: { id: parseInt(id) },
      data: {
        name,
        zone,
        description,
        quantity: quantity ? parseInt(quantity) : undefined,
        status
      }
    });
    res.json(equipment);
  } catch (error) {
    console.error('Error updating equipment:', error);
    res.status(500).json({ error: 'Failed to update equipment' });
  }
};

// Delete equipment
export const deleteEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.equipment.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Equipment deleted successfully' });
  } catch (error) {
    console.error('Error deleting equipment:', error);
    res.status(500).json({ error: 'Failed to delete equipment' });
  }
};