import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs';
import 'dotenv/config'

async function main() {
  const username = process.env.SEED_ADMIN_USERNAME;
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error('Missing SEED_ADMIN_USERNAME or SEED_ADMIN_PASSWORD in environment.');
  }

  const passwordHash = await hash(password, 10);
  await prisma.user.upsert({
    where: { username },
    update: {},
    create: {
      username,
      password: passwordHash,
      role: 'SUPER_ADMIN',
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
