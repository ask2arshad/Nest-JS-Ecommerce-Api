import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const seller = await prisma.seller.create({
    data: {
      name: 'Khanwood Interiors',
      kycStatus: 'VERIFIED',
      gst: '29ABCDE1234F1Z5',
      showrooms: {
        create: [
          {
            city: 'Lucknow',
            address: 'Aliganj Main Road',
            lat: 26.85,
            lng: 80.95,
            verified: true,
          },
        ],
      },
    },
    include: { showrooms: true },
  });

  console.log('Seed complete ✅', seller);
}

main().finally(() => prisma.$disconnect());
