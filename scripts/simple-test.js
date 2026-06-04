require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

// Try with connection options
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  pool: {
    min: 1,
    max: 10,
  },
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Testing simple insert...");

  try {
    await prisma.$connect();
    console.log("✅ Connected");

    const result = await prisma.itemType.create({
      data: {
        name: "Snippet",
        icon: "</>",
        color: "#3b82f6",
        isSystem: true,
      },
    });
    console.log("✅ Created:", result.name);

  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error("Code:", error.code);
  } finally {
    await prisma.$disconnect();
  }
}

main();