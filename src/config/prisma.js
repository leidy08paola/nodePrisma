// configuracion del prisma client
// se instancia una unica vez y se exporta para ausarla en todoos los controladores

// prisma se conecta autmaticamente ah mysql usando la database_url .env

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient();

// manejo de graceful de cierre

process.on('SIGINT', async () => {
    await prisma.$disconnect()
    process.exit(0)
});

module.exports = prisma;
