import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function getMembers(req: Request, res: Response) {
  try {
    const members = await prisma.member.findMany({
      include: { payments: true, attendance: true },
      orderBy: { joinedAt: "desc" },
    });
    res.json({ success: true, data: members });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function createMember(req: Request, res: Response) {
  try {
    const { firstName, lastName, phone, membershipExpiresAt } = req.body;
    const member = await prisma.member.create({
      data: { firstName, lastName, phone, membershipExpiresAt: membershipExpiresAt ? new Date(membershipExpiresAt) : undefined },
    });
    res.json({ success: true, data: member });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function updateMember(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const member = await prisma.member.update({
      where: { id },
      data: req.body,
    });
    res.json({ success: true, data: member });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function deleteMember(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.member.delete({ where: { id } });
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function blockMember(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const member = await prisma.member.update({
      where: { id },
      data: { status: "EXPIRED" },
    });
    res.json({ success: true, data: member });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}
export async function unblockMember(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const member = await prisma.member.update({
      where: { id },
      data: { status: "ACTIVE" },
    });
    res.json({ success: true, data: member });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}