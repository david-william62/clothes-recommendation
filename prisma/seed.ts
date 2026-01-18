import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  const adminPassword = await bcrypt.hash("Admin@123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@stylerec.com" },
    update: {},
    create: { email: "admin@stylerec.com", password: adminPassword, name: "Admin User", role: "admin" },
  });
  console.log("✅ Admin:", admin.email);

  const userPassword = await bcrypt.hash("User@123", 12);
  const user = await prisma.user.upsert({
    where: { email: "user@stylerec.com" },
    update: {},
    create: {
      email: "user@stylerec.com",
      password: userPassword,
      name: "Test User",
      role: "user",
      preference: { create: { gender: "male", size: "M" } },
    },
  });
  console.log("✅ User:", user.email);

  const cats = await Promise.all([
    prisma.category.upsert({ where: { name: "T-Shirts" }, update: {}, create: { name: "T-Shirts" } }),
    prisma.category.upsert({ where: { name: "Jeans" }, update: {}, create: { name: "Jeans" } }),
    prisma.category.upsert({ where: { name: "Dresses" }, update: {}, create: { name: "Dresses" } }),
    prisma.category.upsert({ where: { name: "Jackets" }, update: {}, create: { name: "Jackets" } }),
  ]);
  console.log("✅ Categories:", cats.length);

  const items = [
    { name: "Cotton Tee", price: 29.99, gender: "unisex", cat: "T-Shirts", feat: true },
    { name: "Slim Jeans", price: 79.99, gender: "male", cat: "Jeans", feat: true },
    { name: "Summer Dress", price: 89.99, gender: "female", cat: "Dresses", feat: true },
    { name: "Leather Jacket", price: 199.99, gender: "unisex", cat: "Jackets", feat: true },
  ];

  for (const i of items) {
    const c = cats.find((x: { name: string }) => x.name === i.cat);
    if (c) {
      await prisma.clothes.create({
        data: {
          name: i.name, price: i.price, gender: i.gender, categoryId: c.id, isFeatured: i.feat,
          sizes: { create: [{ size: "S", stock: 10 }, { size: "M", stock: 20 }, { size: "L", stock: 10 }] },
        },
      });
    }
  }
  console.log("✅ Clothes:", items.length);
  console.log("\n🎉 Done!\n📝 Admin: admin@stylerec.com / Admin@123\n   User: user@stylerec.com / User@123");
}

main().catch(console.error).finally(() => prisma.$disconnect());
