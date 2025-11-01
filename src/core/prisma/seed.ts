import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
async function main() {
  const seller = await db.seller.upsert({
    where: { id: 'seed-seller' },
    update: {},
    create: { id:'seed-seller', name:'Khanwood Interiors', kycStatus:'VERIFIED' }
  });
  await db.showroom.upsert({
    where: { id: 'seed-showroom' },
    update: {},
    create: { id:'seed-showroom', sellerId:seller.id, city:'Lucknow', address:'Aliganj',
              lat:26.85, lng:80.95, verified:true }
  });
  console.log('Seeded ✅');
}
main().finally(()=>db.$disconnect());
