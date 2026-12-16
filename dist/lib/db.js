// src/lib/db.ts
// Database configuration and Prisma client setup
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
const adapter = new PrismaLibSql({
    url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({
    adapter,
    log: ['query', 'error', 'warn'],
});
// Handle graceful shutdown
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});
export default prisma;
//# sourceMappingURL=db.js.map