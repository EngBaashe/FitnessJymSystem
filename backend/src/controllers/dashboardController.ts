import prisma from "../lib/prisma";
import { Request, Response } from "express";

// 📌 DASHBOARD SUMMARY STATISTICS
export async function dashboardStats(req: Request, res: Response) {
  try {
    const totalMembers = await prisma.member.count();
    const activeMembers = await prisma.member.count({ where: { status: "ACTIVE" } });
    const blockedMembers = await prisma.member.count({ where: { status: "EXPIRED" } });
    const totalPayments = await prisma.payment.count();

    const revenue = await prisma.payment.aggregate({
      _sum: { amount: true }
    });

    // Attendance for today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendanceToday = await prisma.attendance.count({
      where: {
        checkIn: { gte: today },
      }
    });

    res.json({
      success: true,
      data: {
        totalMembers,
        activeMembers,
        blockedMembers,
        totalPayments,
        revenue: revenue._sum.amount || 0,
        attendanceToday,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}



// 📌 LATEST ACTIVITIES (Recent Payments + Recent Attendance)
export async function recentActivities(req: Request, res: Response) {
  try {
    const recentPayments = await prisma.payment.findMany({
      include: { member: true },
      orderBy: { paidAt: "desc" },
      take: 5,
    });

    const recentAttendance = await prisma.attendance.findMany({
      include: { member: true },
      orderBy: { checkIn: "desc" },
      take: 5,
    });

    res.json({
      success: true,
      data: {
        recentPayments,
        recentAttendance,
      },
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}



// 📌 MEMBERSHIP PLAN STATS (How many members per plan)
export async function membershipPlanStats(req: Request, res: Response) {
  try {
    const plans = await prisma.membershipPlan.findMany({
      include: {
        _count: {
          select: { members: true }
        }
      }
    });

    res.json({
      success: true,
      data: plans,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}



// 📌 ATTENDANCE STATISTICS (Last 7 Days)
export async function attendanceStats(req: Request, res: Response) {
  try {
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      return date;
    }).reverse();

    const results = [];

    for (const day of last7Days) {
      const nextDay = new Date(day);
      nextDay.setDate(day.getDate() + 1);

      const count = await prisma.attendance.count({
        where: {
          checkIn: {
            gte: day,
            lt: nextDay,
          },
        },
      });

      results.push({
        date: day.toISOString().slice(0, 10),
        count,
      });
    }

    res.json({
      success: true,
      data: results,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
}
