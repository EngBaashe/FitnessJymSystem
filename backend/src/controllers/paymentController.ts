import { Request, Response } from "express";
import prisma from "../lib/prisma";


// GET ALL PAYMENTS
// =========================
export async function getAllPayments(req: Request, res: Response) {
  try {
    const payments = await prisma.payment.findMany({
      include: {
        member: true,
        membershipPlan: true,
      },
      orderBy: { paidAt: "desc" },
    });

    res.json({ success: true, data: payments });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err });
  }
}


// CREATE PAYMENT
// =========================
export async function createPayment(req: Request, res: Response) {
  try {
    const { memberId, amount, method, membershipPlanId, transactionRef } = req.body;

    const payment = await prisma.payment.create({
      data: {
        memberId: Number(memberId),
        amount: Number(amount),
        method,
        membershipPlanId: membershipPlanId ? Number(membershipPlanId) : null,
        transactionRef,
        status: "PAID",
      },
      include: { member: true, membershipPlan: true },
    });

    res.json({ success: true, data: payment });
  } catch (err) {
    res.status(500).json({ success: false, message: "Create payment failed", error: err });
  }
}


// UPDATE PAYMENT STATUS

export async function updatePaymentStatus(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    const payment = await prisma.payment.update({
      where: { id },
      data: { status },
    });

    res.json({ success: true, data: payment });
  } catch (err) {
    res.status(500).json({ success: false, message: "Update failed", error: err });
  }
}


// DELETE PAYMENT
// =========================
export async function deletePayment(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    await prisma.payment.delete({ where: { id } });

    res.json({ success: true, message: "Payment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Delete failed", error: err });
  }
}

// =========================
// GET PAYMENTS FOR ONE MEMBER
// =========================
export async function getMemberPayments(req: Request, res: Response) {
  try {
    const memberId = Number(req.params.memberId);

    const payments = await prisma.payment.findMany({
      where: { memberId },
      include: { membershipPlan: true },
      orderBy: { paidAt: "desc" },
    });

    res.json({ success: true, data: payments });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch member payments", error: err });
  }
}

// GET ALL PLANS
// =========================
export async function getMembershipPlans(req: Request, res: Response) {
  try {
    const plans = await prisma.membershipPlan.findMany({
      orderBy: { durationDays: "asc" },
    });

    res.json({ success: true, data: plans });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to get plans", error: err });
  }
}

// CREATE PLAN
// =========================
export async function createMembershipPlan(req: Request, res: Response) {
  try {
    const { name, durationDays, price } = req.body;

    const plan = await prisma.membershipPlan.create({
      data: {
        name,
        durationDays: Number(durationDays),
        price: Number(price),
      },
    });

    res.json({ success: true, data: plan });
  } catch (err) {
    res.status(500).json({ success: false, message: "Plan creation failed", error: err });
  }
}

// DELETE PLAN
export async function deleteMembershipPlan(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    await prisma.membershipPlan.delete({ where: { id } });

    res.json({ success: true, message: "Plan deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Delete failed", error: err });
  }
}
