import { Request, Response } from "express";
import prisma from "../lib/prisma";

// ➤ Get All Trainers
export async function getAllTrainers(req: Request, res: Response) {
  try {
    const trainers = await prisma.trainer.findMany({
      include: {
        user: true,
        assignments: {
          include: { member: true }
        },
        classes: true,
      },
    });
    res.json({ success: true, data: trainers });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
}

// ➤ Create Trainer (Admin only)
export async function createTrainer(req: Request, res: Response) {
  try {
    const { email, passwordHash, firstName, lastName, phone, bio, specialties } = req.body;

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        role: "TRAINER",
        firstName,
        lastName,
      },
    });

    const trainer = await prisma.trainer.create({
      data: {
        userId: user.id,
        phone,
        bio,
        specialties,
      },
    });

    res.json({ success: true, data: trainer });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
}

// ➤ Update Trainer
export async function updateTrainer(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { phone, bio, specialties } = req.body;

    const trainer = await prisma.trainer.update({
      where: { id },
      data: {
        phone,
        bio,
        specialties,
      },
    });

    res.json({ success: true, data: trainer });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
}

// ➤ Delete Trainer
export async function deleteTrainer(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    await prisma.trainer.delete({ where: { id } });

    res.json({ success: true, message: "Trainer deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
}

// ➤ Assign Trainer to Member
export async function assignTrainer(req: Request, res: Response) {
  try {
    const { memberId, trainerId } = req.body;

    const assignment = await prisma.memberTrainerAssignment.create({
      data: {
        memberId: Number(memberId),
        trainerId: Number(trainerId),
      },
      include: { member: true, trainer: true },
    });

    res.json({ success: true, data: assignment });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
}

// ➤ Remove Trainer Assignment
export async function removeAssignment(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    await prisma.memberTrainerAssignment.update({
      where: { id },
      data: { endedAt: new Date() },
    });

    res.json({ success: true, message: "Trainer unassigned" });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
}