import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail, findUserById, updateUser, updatePassword } from "../models/AuthModel.js";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    if (user.role !== "ADMIN") return res.status(403).json({ message: "Admin only" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || "", {
      expiresIn: "7d",
    });

    res.json({ token, user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: "Login error", error: err });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) return res.status(400).json({ message: "Full name, email and password required" });
    const existingUser = await findUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: "User already exists" });
    const newUser = await createUser(fullName, email, password);
    const token = jwt.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET || "", {
      expiresIn: "7d",
    });
    res.status(201).json({ message: "User registered", token, user: { id: newUser.id, email: newUser.email, fullName: newUser.fullName, role: newUser.role } });
  } catch (err) {
    res.status(500).json({ message: "Registration error", error: err });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    // For stateless JWT, logout is handled on the client side
    // But we can add token to a blacklist if needed in the future
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ message: "Logout error", error: err });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const user = await findUserById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Profile retrieval error", error: err });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { fullName, email } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ message: "Full name and email are required" });
    }

    // Check if email is already taken by another user
    const existingUser = await findUserByEmail(email);
    if (existingUser && existingUser.id !== userId) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const updatedUser = await updateUser(userId, { fullName, email });
    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Profile update error", error: err });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current password and new password are required" });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ message: "New password must be at least 8 characters long" });
    }

    const user = await findUserById(userId, true);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Verify current password
    const match = await bcrypt.compare(currentPassword, (user as any).passwordHash);
    if (!match) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    // Hash new password
    const newPasswordHash = await bcrypt.hash(newPassword, 10);
    await updatePassword(userId, newPasswordHash);

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Password change error", error: err });
  }
};