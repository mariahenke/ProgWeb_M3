import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma; //exporta a isntancia para ser importada nos controllers
