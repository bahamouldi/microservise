import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.account.createMany({
    data: [
      { login: "admin", password: "admin", roles: ["ROLE_ADMIN"], status: "open" },
      { login: "user", password: "user", roles: ["ROLE_USER"], status: "open" },
    ],
    skipDuplicates: true,
  });
}

main()
  .catch(console.error)
  .finally(async () => prisma.$disconnect());
