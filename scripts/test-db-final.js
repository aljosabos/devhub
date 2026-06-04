require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  min: 1,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Testing database connection...");

  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully!");

    // Test query - count system ItemTypes
    const systemTypesCount = await prisma.itemType.count({
      where: { isSystem: true },
    });
    console.log(`📊 System ItemTypes count: ${systemTypesCount}`);

    // List all ItemTypes
    const allTypes = await prisma.itemType.findMany();
    console.log("\n📦 All ItemTypes:");
    for (const type of allTypes) {
      console.log(`  - ${type.name} (${type.icon || "no icon"}) ${type.isSystem ? "[SYSTEM]" : "[CUSTOM]"}`);
    }

    // Test tables exist
    const tables = ["User", "Account", "Session", "Item", "ItemType", "Collection", "Tag", "ItemTag", "VerificationToken"];
    console.log("\n🗄️  Tables status:");
    for (const table of tables) {
      const model = prisma[table.toLowerCase()];
      if (model && typeof model.count === 'function') {
        const count = await model.count();
        console.log(`  - ${table}: ${count} records`);
      } else {
        console.log(`  - ${table}: N/A`);
      }
    }

    console.log("\n✅ All tests passed!");
  } catch (error) {
    console.error("❌ Database error:", error.message);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});