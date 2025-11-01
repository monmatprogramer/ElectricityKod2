const {PrismaClient} = require('@prisma/client');

const globalForPrisma = global;

const prisma = globalForPrisma.prisma || new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

module.exports = prisma;


//----1
// // config/prismaClient.js
// const { PrismaClient } = require('@prisma/client');

// const prisma = new PrismaClient({
//   log: ['query', 'info', 'warn', 'error'],
// });

// module.exports = prisma;