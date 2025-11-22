import { Request, Response } from "express";
import prisma from "../prisma";

export async function getTodayAttendance(req: Request, res: Response) {
  try {
    const start = new Date();
    start.setHours(0,0,0,0);
    const logs = await prisma.attendance.findMany({
      where: { checkIn: { gte: start } },
      include: { member: true },
      orderBy: { checkIn: "desc" }
    });
    res.json({ success: true, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function createAttendance(req: Request, res: Response) {
  try {
    const { memberId, source } = req.body;
    const log = await prisma.attendance.create({
      data: { memberId: Number(memberId), source }
    });
    res.json({ success: true, data: log });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}
export async function updateAttendance(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { checkOut } = req.body;
    const log = await prisma.attendance.update({
      where: { id },
      data: { checkOut }
    });
    res.json({ success: true, data: log });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  } 
}
export async function getMemberAttendance(req: Request, res: Response) { 
    try {
    const memberId = Number(req.params.memberId);
    const logs = await prisma.attendance.findMany({
      where: { memberId },
      orderBy: { checkIn: "desc" },
    });
    res.json({ success: true, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function deleteAttendance(req: Request, res: Response) {
    try {
    const id = Number(req.params.id);
    await prisma.attendance.delete({ where: { id } });
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}

export async function getAttendanceBetweenDates(req: Request, res: Response) {
    try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({ success: false, message: "startDate and endDate are required" });
    }
    const start = new Date(startDate as string);
    const end = new Date(endDate as string);
    end.setHours(23,59,59,999);
}catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}