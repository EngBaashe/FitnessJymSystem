import { Request, Response } from "express";
import prisma from "../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    if (user.role !== "ADMIN") return res.status(403).json({ message: "Admin only" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || "", {
      expiresIn: "7d",
    });

    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ message: "Login error", error: err });
  }
}


// export async function register(req: Request, res: Response) {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ message: "Email and password required" });
//     const existingUser = await prisma.user.findUnique({ where: { email } });
//     if (existingUser) return res.status(400).json({ message: "User already exists" });
//     const passwordHash = await bcrypt.hash(password, 10);
//     const newUser = await prisma.user.create({
//       data: { email, passwordHash, role: "ADMIN" },
//     });
//     res.status(201).json({ message: "User registered", userId: newUser.id });
//   } catch (err) {
//     res.status(500).json({ message: "Registration error", error: err });
//   }
// }

export async function getProfile(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, role: true, createdAt: true }, 
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Profile retrieval error", error: err });
  }
}