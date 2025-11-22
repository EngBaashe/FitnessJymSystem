import prisma from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@gym.com";
  const plain = process.env.ADMIN_PASSWORD || "admin123";
  const hash = await bcrypt.hash(plain, 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Admin already present:", email);
    return;
  }

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: hash,
      role: "ADMIN",
      firstName: "Super",
      lastName: "Admin",
    },
  });

  console.log("Admin created:", user.email);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
