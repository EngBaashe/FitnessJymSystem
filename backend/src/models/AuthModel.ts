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

export const findUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id },
    select: { id: true, email: true, fullName: true, role: true, createdAt: true },
  });
};