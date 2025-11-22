import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";

export const createUser = async (fullName: string, email: string, password: string, role: string = "ADMIN") => {
  const passwordHash = await bcrypt.hash(password, 10);
  return await prisma.user.create({
    data: { fullName, email, passwordHash, role: role as any },
  });
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({ where: { email } });
};

export const findUserById = async (id: number, includePassword: boolean = false) => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      createdAt: true,
      ...(includePassword && { passwordHash: true })
    },
  });
};

export const updateUser = async (id: number, data: { fullName?: string; email?: string }) => {
  return await prisma.user.update({
    where: { id },
    data,
    select: { id: true, email: true, fullName: true, role: true },
  });
};

export const updatePassword = async (id: number, newPasswordHash: string) => {
  return await prisma.user.update({
    where: { id },
    data: { passwordHash: newPasswordHash },
    select: { id: true, email: true, fullName: true, role: true },
  });
};