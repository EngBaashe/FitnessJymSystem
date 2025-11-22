import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

// Get all members
export const getMembers = async (req: Request, res: Response) => {
  try {
    const members = await prisma.user.findMany({
      where: { role: 'MEMBER' },
      orderBy: { createdAt: 'desc' }
    });
    res.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    res.status(500).json({ error: 'Failed to fetch members' });
  }
};

// Get member by ID
export const getMemberById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const member = await prisma.user.findUnique({
      where: { id: parseInt(id), role: 'MEMBER' }
    });
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json(member);
  } catch (error) {
    console.error('Error fetching member:', error);
    res.status(500).json({ error: 'Failed to fetch member' });
  }
};

// Create new member
export const createMember = async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      phoneNumber,
      gender,
      weight,
      branch,
      membershipType,
      joinDate,
      expirationDate,
      status,
      profileImage
    } = req.body;

    // Generate a unique email for the member since email is required and unique
    const email = `member_${Date.now()}@gym.com`;

    const member = await prisma.user.create({
      data: {
        email,
        fullName,
        phoneNumber,
        gender,
        weight: weight ? parseFloat(weight) : null,
        branch,
        membershipType,
        joinDate: new Date(joinDate),
        expirationDate: new Date(expirationDate),
        status: status || 'Active',
        role: 'MEMBER',
        createdBy: req.body.createdBy,
        profileImage
      }
    });
    res.status(201).json(member);
  } catch (error) {
    console.error('Error creating member:', error);
    res.status(500).json({ error: 'Failed to create member' });
  }
};

// Update member
export const updateMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      fullName,
      phoneNumber,
      gender,
      weight,
      branch,
      membershipType,
      joinDate,
      expirationDate,
      status,
      profileImage
    } = req.body;

    const member = await prisma.user.update({
      where: { id: parseInt(id), role: 'MEMBER' },
      data: {
        fullName,
        phoneNumber,
        gender,
        weight: weight ? parseFloat(weight) : null,
        branch,
        membershipType,
        joinDate: new Date(joinDate),
        expirationDate: new Date(expirationDate),
        status,
        profileImage
      }
    });
    res.json(member);
  } catch (error) {
    console.error('Error updating member:', error);
    res.status(500).json({ error: 'Failed to update member' });
  }
};

// Delete member
export const deleteMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: parseInt(id), role: 'MEMBER' }
    });
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ error: 'Failed to delete member' });
  }
};