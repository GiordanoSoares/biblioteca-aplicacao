import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";

async function main() {
  const passwordHash = await bcrypt.hash("123456", 8);

  await prisma.user.upsert({
    where: { email: "admin@email.com" },
    update: {},
    create: {
      name: "Admin Teste",
      email: "admin@email.com",
      password: passwordHash,
      role: "admin"
    }
  });

  await prisma.user.upsert({
    where: { email: "client@email.com" },
    update: {},
    create: {
      name: "Cliente Teste",
      email: "client@email.com",
      password: passwordHash,
      role: "client"
    }
  });

  console.log("Seed executado com sucesso!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });